// Daily Drop: once per day (Mountain time) per household, Gemini adds 60 fresh names (20 boy, 20 girl,
// 20 neutral) that nobody in the household has seen before. Each batch is stored as its own record, so two
// phones opening the app at the same moment can never overwrite each other's batch.
//
// Speed: the 60 names come from three small requests made at the same time (one per gender), with the model's
// extra "thinking" turned off, and each request is cut off after 18 seconds so the whole call stays well under
// Netlify's time limit. If one part fails, the names that did arrive are kept and the missing part is filled
// in the next time anyone opens the app or the invite page that day.
import { store, clean, takeQuota } from "../shared/lib.mjs";

const PER_DAY = 60;
const PER_GENDER = PER_DAY / 3;
const dayKey = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "America/Denver" }); // YYYY-MM-DD
const GENDER = { b: "boy", g: "girl", n: "gender-neutral" };

const system = (g, count) => `You are a thoughtful baby-name consultant. Return ONLY valid JSON, no markdown.
Schema: {"names":[{"n":"Name","g":"${g}","s":"classic|unique","m":"short meaning","o":"origin"}]}
Rules:
- Exactly ${count} ${GENDER[g]} names, all with g:"${g}".
- Roughly 40% classic, 60% unique. Real, wearable names — no invented gibberish, no novelty spellings unless genuinely in use.
- The family is a mixed-race couple (Black father, white mother). Favor names that feel warm, modern and beautiful across both
  heritages: African, African-American, Afro-Caribbean, and European roots, plus names popular with blended families.
- Vary origins and sounds. Never repeat any name from the exclusion list (case-insensitive).
- "m" under 60 characters, "o" under 30 characters. Name is letters, spaces, hyphens or apostrophes only.`;

const clip = (x, n) => String(x || "").replace(/[<>"`]/g, "").trim().slice(0, n);
function sanitize(list, seen, g) {
  const out = [];
  for (const x of Array.isArray(list) ? list : []) {
    const n = String((x && x.n) || "").trim();
    if (!/^[A-Za-z][A-Za-z' -]{0,29}$/.test(n)) continue;   // reject anything that isn't a clean name — don't try to repair it
    const k = n.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ n, g, s: x.s === "classic" ? "classic" : "unique", m: clip(x.m, 60), o: clip(x.o, 30) });
  }
  return out;
}

async function callModel(key, model, g, count, exclude, fast, signal) {
  const generationConfig = { responseMimeType: "application/json", temperature: 1.0 };
  if (fast) generationConfig.thinkingConfig = { thinkingBudget: 0 };   // skip slow "thinking" — names don't need it
  return fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
    method: "POST", signal,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system(g, count) }] },
      contents: [{ role: "user", parts: [{ text: `${count} ${GENDER[g]} names, please.\nExclusion list (already seen — do not use): ${exclude.join(", ")}` }] }],
      generationConfig,
    }),
  });
}

async function askGemini(key, g, count, exclude) {
  const models = (process.env.GEMINI_TEXT_MODEL ? [process.env.GEMINI_TEXT_MODEL] : []).concat(["gemini-2.5-flash", "gemini-3.1-flash", "gemini-3.7-flash"]);
  const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 18000);
  try {
    let r;
    for (const m of models) {
      r = await callModel(key, m, g, count, exclude, true, ctl.signal);
      if (r.status === 400) r = await callModel(key, m, g, count, exclude, false, ctl.signal);   // model doesn't take the speed setting
      if (r.status !== 404) break;
    }
    if (!r.ok) throw new Error(`Gemini ${r.status}`);
    const data = await r.json();
    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").replace(/```json|```/g, "").trim();
    return JSON.parse(text).names;
  } finally { clearTimeout(timer); }
}

async function readBatches(st, h) {
  const { blobs } = await st.list({ prefix: `${h}/daily/` });
  const keys = blobs.map((b) => b.key).sort().slice(-150); // keep the most recent batches
  return Promise.all(keys.map(async (k) => ({ date: k.split("/")[2], names: (await st.get(k, { type: "json" })) || [] })));
}

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const url = new URL(req.url);
  const st = store();
  // Opened from the app (?h=household) or from the family invite page (?p=invite code).
  let h = clean(url.searchParams.get("h"));
  const p = (url.searchParams.get("p") || "").replace(/[^a-z0-9]/gi, "").slice(0, 20);
  if (!h && p) h = clean((await st.get(`party/${p}`)) || "");
  if (!h) return Response.json({ error: "missing household code" }, { status: 400 });

  const today = dayKey();
  let batches = await readBatches(st, h);
  let note = "";
  // Each day has one record per gender (…/daily/<date>/b, /g, /n). Two phones fetching at the same instant write
  // the same three records, so the day can never end up with double the names.
  const have = { b: 0, g: 0, n: 0 }, done = new Set();
  const { blobs: todays } = await st.list({ prefix: `${h}/daily/${today}/` });
  todays.forEach(({ key }) => { const g = key.split("/")[3]; if (g in have) done.add(g); });
  batches.filter((b) => b.date === today).forEach((b) => b.names.forEach((x) => { if (x.g in have) have[x.g]++; }));   // older-style batches count too
  const need = Object.keys(have).filter((g) => !done.has(g) && have[g] < PER_GENDER - 2).map((g) => [g, PER_GENDER - have[g]]);

  if (need.length) {
    const key = (process.env.GEMINI_API_KEY || "").trim();
    const lockKey = `${h}/daily-lock/${today}`;
    const lock = Number((await st.get(lockKey)) || 0);
    if (!key) note = "Daily names need GEMINI_API_KEY set on the site.";
    else if (Date.now() - lock < 45000) note = "Today's names are on their way.";   // another phone is already fetching them
    else {
      const q = await takeQuota(h, "daily-names", 8, 600);
      if (!q.ok) note = q.error;
      else {
        await st.set(lockKey, String(Date.now()));
        try {
          const body = await req.json().catch(() => ({}));
          const seen = new Set([...(Array.isArray(body.exclude) ? body.exclude.slice(0, 2000) : []), ...batches.flatMap((b) => b.names.map((x) => x.n))].map((x) => String(x).toLowerCase()));
          const exclude = [...seen].slice(-1500);
          const results = await Promise.allSettled(need.map(([g, count]) => askGemini(key, g, count, exclude)));
          const fresh = []; const taken = new Set(seen);
          for (const [i, r] of results.entries()) {
            if (r.status !== "fulfilled") continue;
            const [g, count] = need[i]; const names = sanitize(r.value, taken, g).slice(0, count);
            if (names.length) { await st.setJSON(`${h}/daily/${today}/${g}`, names); fresh.push(...names); }
          }
          if (fresh.length) batches = await readBatches(st, h);
          const failed = results.filter((r) => r.status === "rejected").length;
          if (!fresh.length) note = "The AI didn't return usable names this time — it will try again shortly.";
          else if (failed) note = `Added ${fresh.length} names; the rest will come in shortly.`;
        } catch (e) { note = `Couldn't fetch today's names (${e.message}).`; }
        finally { await st.delete(lockKey); }
      }
    }
  }
  if (p && !url.searchParams.get("h")) return Response.json({ today, added: batches.filter((b) => b.date === today).reduce((t, b) => t + b.names.length, 0), note });
  return Response.json({ today, batches, note });
};

export const config = { path: "/api/daily-names" };
