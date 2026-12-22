export const MATCH_CATEGORIES = [
  ['objects', 'Objects', 'Match identical pictures.'],
  ['numbers', 'Numbers', 'Match numbers.'],
  ['letters', 'Letters', 'Match letters.'],
];
export const NUMBER_RANGES = [5, 10, 20];
export const LETTER_TYPES = [['upper', 'Uppercase'], ['lower', 'Lowercase'], ['mixed', 'Uppercase to lowercase']];
export const MATCH_OBJECTS = ['apple', 'sun', 'fish', 'ball', 'moon', 'tree', 'rabbit', 'pig', 'book', 'cat', 'bus', 'leaf'];

export function matchingMode(settings = {}) {
  return {
    category: MATCH_CATEGORIES.some(([id]) => id === settings.category) ? settings.category : 'objects',
    numberMax: NUMBER_RANGES.includes(Number(settings.numberMax)) ? Number(settings.numberMax) : 10,
    letterType: LETTER_TYPES.some(([id]) => id === settings.letterType) ? settings.letterType : 'upper',
  };
}

export function matchingItems(settings) {
  const { category, numberMax, letterType } = matchingMode(settings);
  if (category === 'numbers') return Array.from({ length: numberMax + 1 }, (_, i) => ({ id: `number-${i}`, name: String(i), prompt: String(i), answer: String(i) }));
  if (category === 'letters') return Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ', (letter) => ({
    id: `letter-${letter}`, name: letter,
    prompt: letterType === 'lower' ? letter.toLowerCase() : letter,
    answer: letterType === 'upper' ? letter : letter.toLowerCase(),
  }));
  return MATCH_OBJECTS.map((art) => ({ id: art, art, name: art[0].toUpperCase() + art.slice(1) }));
}

export const MATCH_PROGRESS = {
  objects: { skillId: 'visual-discrimination', subskillId: 'same-picture-matching' },
  numbers: { skillId: 'number-sense', subskillId: 'numeral-recognition' },
  letters: { skillId: 'letter-recognition', subskillId: 'visual-letter-matching' },
};
