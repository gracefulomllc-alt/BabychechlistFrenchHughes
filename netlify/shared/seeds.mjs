// One-time records added on Terel's behalf (for people who told him in person instead of using the invite link).
// Each runs once per household, the first time anyone opens the app or the invite page after it ships.
import { writeGuess, writeGuestName } from "./swipes.mjs";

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

export async function applySeeds(st, h) {
  for (const s of SEEDS) {
    if (s.h !== h) continue;
    const flag = `${h}/seed/${s.id}`;
    if (await st.get(flag)) continue;
    const bucket = await writeGuestName(st, h, s.guest);
    if (bucket && s.guess) await writeGuess(st, h, bucket, s.guess);
    await st.set(flag, String(Date.now()));
  }
}
