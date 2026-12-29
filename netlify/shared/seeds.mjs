// One-time records added on Terel's behalf (for people who told him in person instead of using the invite link).
// Each runs once per household, the first time anyone opens the app or the invite page after it ships.
import { writeGuess, writeGuestName, resetBucket, enc } from "./swipes.mjs";

const SEEDS = [
  { id: "2026-12-14-dr-segaline", h: "A8MZF3G3TK", guest: "Dr. Segaline", guess: "boy" },
  { id: "2026-12-16-ptv", h: "A8MZF3G3TK", guest: "PTV", guess: "girl" },
  { id: "2026-12-19-grandma-laura", h: "A8MZF3G3TK", guest: "Grandma Laura", guess: "boy" },   // same name she plays under, so it joins her existing swipes
  { id: "2026-12-19-michelle", h: "A8MZF3G3TK", guest: "Michelle", guess: "girl" },   // same name she plays under
  { id: "2026-12-20-eddie", h: "A8MZF3G3TK", guest: "Eddie", guess: "boy" },
  { id: "2026-12-25-papo", h: "A8MZF3G3TK", guest: "Papo", guess: "boy" },
  { id: "2026-12-25-bregitta", h: "A8MZF3G3TK", guest: "Bregitta", guess: "boy" },   // confirms her boy vote under the name she plays as
  { id: "2026-12-25-turray", h: "A8MZF3G3TK", guest: "Turray", guess: "boy" },   // same name he plays under
  { id: "2026-12-27-chip", h: "A8MZF3G3TK", guest: "Chip", guess: "girl" },
];

// One-time clean-ups: swipes and votes made by accident (Terel's phone in "🙂 Guest" mode with no name, Dec 2026).
const REMOVALS = [
  { id: "2026-12-29-accidental-guest", h: "A8MZF3G3TK", buckets: ["guest:", "guest:guest"] },
];

export async function applySeeds(st, h) {
  for (const r of REMOVALS) {
    if (r.h !== h) continue;
    const flag = `${h}/seed/${r.id}`;
    if (await st.get(flag)) continue;
    for (const b of r.buckets) {
      await resetBucket(st, h, b);                       // their swipes
      await writeGuess(st, h, b, null);                  // their boy/girl vote
      await st.delete(`${h}/gn/${enc(b.slice(6))}`);     // their name in the list
    }
    const doc = await st.get(h, { type: "json" });        // older copies of the name list kept inside the main record
    if (doc && doc.meta && doc.meta.guestNames) {
      let changed = false; for (const b of r.buckets) if (b in doc.meta.guestNames) { delete doc.meta.guestNames[b]; changed = true; }
      if (doc.meta.swipes) for (const b of r.buckets) if (b in doc.meta.swipes) { delete doc.meta.swipes[b]; changed = true; }
      if (changed) await st.setJSON(h, doc);
    }
    await st.set(flag, String(Date.now()));
    await st.set(`${h}/ver`, String(Date.now()));        // tell open phones to refresh
  }
  for (const s of SEEDS) {
    if (s.h !== h) continue;
    const flag = `${h}/seed/${s.id}`;
    if (await st.get(flag)) continue;
    const bucket = await writeGuestName(st, h, s.guest);
    if (bucket && s.guess) await writeGuess(st, h, bucket, s.guess);
    await st.set(flag, String(Date.now()));
  }
}
