// Lexicon-based sentiment triage for inbox messages.
// Negative + urgent keywords route to priority; joy routes to praise folder.

const NEGATIVE = {
  angry: 2, terrible: 2, awful: 2, worst: 2, broken: 2, useless: 2,
  refund: 1, cancel: 1, late: 1, bug: 1, down: 1, complain: 2, disappointed: 1, fail: 1,
};
const URGENT = ["asap", "urgent", "immediately", "emergency", "right now"];
const POSITIVE = { love: 2, great: 1, awesome: 2, thanks: 1, thank: 1, excellent: 2, amazing: 2 };

function classify(text) {
  const words = String(text || "").toLowerCase().split(/[^a-z]+/);
  let score = 0;
  let urgent = false;
  for (const w of words) {
    if (NEGATIVE[w]) score -= NEGATIVE[w];
    if (POSITIVE[w]) score += POSITIVE[w];
  }
  for (const u of URGENT) {
    if (text && text.toLowerCase().includes(u)) urgent = true;
  }
  if (score <= -2 || urgent) return { bucket: "priority", score, urgent };
  if (score >= 2) return { bucket: "praise", score, urgent };
  return { bucket: "normal", score, urgent };
}

function triage(messages) {
  return messages.map((m) => ({ ...m, ...classify(m.text) }));
}

module.exports = { classify, triage };
