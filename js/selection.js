// Leitner boxes computed from the attempt log, and choosing the next set of prompts.
import { BLANK, fillInForms, blankSlot } from './grading.js';

export const SET_SIZE = 10;
const BOX_WEIGHT = { 1: 16, 2: 8, 3: 4, 4: 2, 5: 1 };
const DAY_MS = 24 * 60 * 60 * 1000;

// First time a word is seen: correct → box 3, almost → box 2, wrong → box 1.
function nextBox(box, result) {
  if (box === undefined) return result === 'correct' ? 3 : result === 'partial' ? 2 : 1;
  if (result === 'correct') return Math.min(5, box + 1);
  if (result === 'partial') return Math.max(1, box - 1);
  return 1;
}

// Returns Map wordId → { box, lastSeen }. Ids no longer in the vocab are ignored.
export function computeProgress(words, attempts, seed) {
  const knownIds = new Set(words.map((w) => w.id));
  const progress = new Map();
  for (const [id, box] of Object.entries(seed.boxes)) {
    if (knownIds.has(id)) progress.set(id, { box, lastSeen: seed.timestamp });
  }
  const ordered = attempts.filter((a) => knownIds.has(a.wordId)).sort((a, b) => a.timestamp - b.timestamp);
  for (const attempt of ordered) {
    const previous = progress.get(attempt.wordId);
    progress.set(attempt.wordId, { box: nextBox(previous?.box, attempt.result), lastSeen: attempt.timestamp });
  }
  return progress;
}

function reviewWeight(entryProgress, now) {
  const days = Math.max(0, (now - entryProgress.lastSeen) / DAY_MS);
  return BOX_WEIGHT[entryProgress.box] * (1 + Math.min(days, 30) / 3);
}

function weightedSample(items, count, weightOf, random) {
  const pool = items.map((item) => ({ item, weight: weightOf(item) }));
  const chosen = [];
  while (chosen.length < count && pool.length) {
    const total = pool.reduce((sum, p) => sum + p.weight, 0);
    let target = random() * total;
    const index = pool.findIndex((p) => (target -= p.weight) <= 0);
    chosen.push(pool.splice(index === -1 ? pool.length - 1 : index, 1)[0].item);
  }
  return chosen;
}

function shuffle(items, random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// About 40–60 % review once there is history; review favours low boxes and words not seen for a while.
export function chooseWords({ words, progress, previousSetIds = [], now = Date.now(), random = Math.random }) {
  const previous = new Set(previousSetIds);
  const fresh = words.filter((w) => !previous.has(w.id));
  const seen = fresh.filter((w) => progress.has(w.id));
  const unseen = fresh.filter((w) => !progress.has(w.id));
  const weightOf = (w) => reviewWeight(progress.get(w.id), now);

  const reviewTarget = seen.length ? Math.round(SET_SIZE * (0.4 + random() * 0.2)) : 0;
  const review = weightedSample(seen, Math.min(reviewTarget, seen.length), weightOf, random);
  const newWords = weightedSample(unseen, SET_SIZE - review.length, () => 1, random);
  let chosen = [...review, ...newWords];

  if (chosen.length < SET_SIZE) {
    const chosenIds = new Set(chosen.map((w) => w.id));
    const remainingSeen = seen.filter((w) => !chosenIds.has(w.id));
    chosen.push(...weightedSample(remainingSeen, SET_SIZE - chosen.length, weightOf, random));
  }
  if (chosen.length < SET_SIZE) {
    const fromPrevious = words.filter((w) => previous.has(w.id));
    chosen.push(...shuffle(fromPrevious, random).slice(0, SET_SIZE - chosen.length));
  }
  return shuffle(chosen, random);
}

// ---------- sentence fill-ins ----------

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export { BLANK };

// Blanks the vocab word (or the conjugated form, or an alt such as "avocate") out of one example sentence; null if not possible.
// The entry's own forms are tried before its alts, longest first; a match must not run on into a letter, so "assistant"
// is never found inside "assistante". The fill-in keeps the slot of the blanked form (its gender, number, person…).
function blankExample(entry, example) {
  if (!example.fr || !example.en) return null;
  const sentence = example.fr;
  const forms = fillInForms(entry).sort((a, b) => a.fromAlt - b.fromAlt || b.form.length - a.form.length);
  for (const { form, slot, hint } of forms) {
    if (form.length < 2) continue;
    const match = new RegExp(`(^|[^\\p{L}])(${escapeRegExp(form)})(?![\\p{L}])`, 'iu').exec(sentence);
    if (!match) continue;
    const start = match.index + match[1].length;
    const blanked = sentence.slice(0, start) + BLANK + sentence.slice(start + match[2].length);
    if (blanked.replace(BLANK, '').replace(/[^\p{L}]/gu, '').length < 4) continue;
    const blankedSlot = blankSlot(entry, match[2], slot, blanked);
    if (!blankedSlot) continue; // an imperative-only form (sois) outside an imperative, e.g. the subjunctive
    return { example, sentence: blanked, answer: match[2], hint, slot: blankedSlot };
  }
  return null;
}

// A fill-in from a random example among those that can be blanked; null if none can.
export function buildFillIn(entry, random = Math.random) {
  const usableFillIns = (entry.examples || []).map((example) => blankExample(entry, example)).filter(Boolean);
  return pickRandom(usableFillIns, random);
}

const pickRandom = (items, random) => (items.length ? items[Math.floor(random() * items.length)] : null);

// The "Examples" study aid on the practice page: the entry's French example sentences with every form of the word
// blanked (conjugated, plural, both genders, alts), so they help without giving the answer away. A sentence in which
// no form is found (a conjugated expression: "Nous faisons… la fête") would show the answer, so it is left out, and
// so are leftovers under 4 letters ("Un ______."). exceptExample: the fill-in's own sentence, already on screen.
// A reflexive verb's infinitive is also blanked without its pronoun ("je dois me ______" for se reposer).
export function hintSentences(entry, exceptExample = null) {
  const reflexiveInfinitive = entry.type === 'verb' ? entry.infinitive.replace(/^(?:se |s')/, '') : null;
  const forms = [...new Set([...fillInForms(entry).map((f) => f.form), reflexiveInfinitive].filter(Boolean))]
    .sort((a, b) => b.length - a.length);
  if (!forms.length) return [];
  const anyForm = new RegExp(`(?<![\\p{L}])(?:${forms.map(escapeRegExp).join('|')})(?![\\p{L}])`, 'giu');
  const sentences = (entry.examples || []).filter((example) => example !== exceptExample).map((example) => {
    const blanked = example.fr.replace(anyForm, BLANK);
    const lettersLeft = blanked.split(BLANK).join('').replace(/[^\p{L}]/gu, '').length;
    return blanked !== example.fr && lettersLeft >= 4 ? blanked : null;
  });
  return [...new Set(sentences.filter(Boolean))];
}

// Mostly vocab: 1–2 of the set become sentence fill-ins when possible.
// Each item carries the one example it uses (the fill-in's, otherwise a random one), so the
// question and the results show the same sentence. hints: the sentences for the "Examples" study aid.
export function buildItems(chosenWords, random = Math.random) {
  const fillInCount = random() < 0.5 ? 1 : 2;
  const fillInsById = new Map();
  for (const entry of chosenWords) {
    const fillIn = buildFillIn(entry, random);
    if (fillIn) fillInsById.set(entry.id, fillIn);
  }
  const fillInIds = new Set(shuffle([...fillInsById.keys()], random).slice(0, fillInCount));
  return chosenWords.map((entry) => {
    if (fillInIds.has(entry.id)) {
      const fillIn = fillInsById.get(entry.id);
      return { entry, fillIn, example: fillIn.example, hints: hintSentences(entry, fillIn.example) };
    }
    return { entry, example: pickRandom(entry.examples || [], random), hints: hintSentences(entry) };
  });
}
