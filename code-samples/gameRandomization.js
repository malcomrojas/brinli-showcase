export function shuffleItems(items, rng = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(rng() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function shuffleDistinctLetters(letters, rng = Math.random) {
  const shuffled = shuffleItems(letters, rng);
  if (shuffled.join('') !== letters.join('')) return shuffled;
  for (let left = 0; left < shuffled.length - 1; left += 1) {
    for (let right = left + 1; right < shuffled.length; right += 1) {
      if (shuffled[left] !== shuffled[right]) {
        [shuffled[left], shuffled[right]] = [shuffled[right], shuffled[left]];
        return shuffled;
      }
    }
  }
  return shuffled;
}

function buildOrder(items, count, getId, rng) {
  if (!items.length || count < 1) return [];
  const order = [];
  while (order.length < count) {
    const batch = shuffleItems(items, rng);
    const previousItem = order[order.length - 1];
    if (batch.length > 1 && previousItem && getId(batch[0]) === getId(previousItem)) {
      const alternate = batch.findIndex((item) => getId(item) !== getId(previousItem));
      [batch[0], batch[alternate]] = [batch[alternate], batch[0]];
    }
    order.push(...batch);
  }
  return order.slice(0, count);
}

export function makeQuestionOrder(items, count, getId = (item) => item.id, previousIds = [], rng = Math.random) {
  if (!items.length || count < 1) return [];
  const idsFor = (order) => order.map(getId);
  const previous = JSON.stringify(previousIds);
  let order = buildOrder(items, count, getId, rng);
  for (let attempt = 0; attempt < 24 && JSON.stringify(idsFor(order)) === previous && items.length > 1; attempt += 1) {
    order = buildOrder(items, count, getId, rng);
  }
  if (JSON.stringify(idsFor(order)) === previous && items.length > 1 && count > 1) {
    for (let index = 1; index < order.length; index += 1) {
      const candidate = [...order];
      [candidate[0], candidate[index]] = [candidate[index], candidate[0]];
      if (candidate.every((item, position) => position === 0 || getId(item) !== getId(candidate[position - 1]))) {
        order = candidate;
        break;
      }
    }
  }
  return order;
}

export function makeSessionQuestionOrder(items, count, storageKey, getId = (item) => item.id, rng = Math.random) {
  let storage;
  try { storage = globalThis.sessionStorage; } catch { storage = null; }
  let previousIds = [];
  try { previousIds = JSON.parse(storage?.getItem(storageKey) || '[]'); } catch { previousIds = []; }
  const order = makeQuestionOrder(items, count, getId, previousIds, rng);
  try { storage?.setItem(storageKey, JSON.stringify(order.map(getId))); } catch { /* storage can be blocked; random play still works */ }
  return order;
}

export function makeBalancedAnswerChoices(choices, answerId, getId = (choice) => choice.id, positionHistory = [], rng = Math.random) {
  if (!Array.isArray(choices) || choices.length < 2) throw new Error('A question needs at least two answer choices.');
  const ids = choices.map(getId);
  if (new Set(ids).size !== ids.length) throw new Error('Answer choices must be unique.');
  const answerIndexes = ids.flatMap((id, index) => id === answerId ? [index] : []);
  if (answerIndexes.length !== 1) throw new Error('A question must have exactly one correct answer choice.');

  const counts = Array.from({ length: choices.length }, (_, index) => positionHistory.filter((position) => position === index).length);
  const lowestCount = Math.min(...counts);
  let preferred = counts.flatMap((count, index) => count === lowestCount ? [index] : []);
  const previousPosition = positionHistory[positionHistory.length - 1];
  if (preferred.length > 1 && previousPosition !== undefined) {
    const alternatives = preferred.filter((index) => index !== previousPosition);
    if (alternatives.length) preferred = alternatives;
  }
  const answerIndex = preferred[Math.floor(rng() * preferred.length)];
  const answer = choices[answerIndexes[0]];
  const distractors = shuffleItems(choices.filter((_, index) => index !== answerIndexes[0]), rng);
  distractors.splice(answerIndex, 0, answer);
  return { choices: distractors, answerIndex };
}

export function validateQuestionChoices(choices, answerId, getId = (choice) => choice.id) {
  if (!Array.isArray(choices) || choices.length < 2) return 'Add at least two different answer choices.';
  const ids = choices.map(getId);
  if (new Set(ids).size !== ids.length) return 'Answer choices must be different.';
  if (ids.filter((id) => id === answerId).length !== 1) return 'Choose exactly one correct answer.';
  return null;
}
