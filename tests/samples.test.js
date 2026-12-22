import test from 'node:test';
import assert from 'node:assert/strict';
import { makeQuestionOrder, makeBalancedAnswerChoices, validateQuestionChoices } from '../code-samples/gameRandomization.js';
import { matchingItems, matchingMode, NUMBER_RANGES } from '../code-samples/matchingModes.js';
import { createCurriculumProgressRecorder } from '../code-samples/progressEvents.js';

test('question ordering avoids immediate repetition across repeated pools', () => {
  const bank = ['a', 'b'].map(id => ({ id }));
  const order = makeQuestionOrder(bank, 9, item => item.id, [], () => 0.4);
  assert.equal(order.length, 9);
  assert.ok(order.every((item, index) => index === 0 || item.id !== order[index - 1].id));
});

test('answer positions remain balanced and each round has one correct choice', () => {
  const bank = ['a', 'correct', 'b'].map(id => ({ id }));
  const history = [];
  for (let round = 0; round < 60; round++) {
    const { choices, answerIndex } = makeBalancedAnswerChoices(bank, 'correct', item => item.id, history, () => 0.5);
    assert.equal(choices.filter(item => item.id === 'correct').length, 1);
    assert.equal(choices[answerIndex].id, 'correct');
    history.push(answerIndex);
  }
  const counts = [0, 1, 2].map(position => history.filter(value => value === position).length);
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
});

test('duplicate choices and missing answers are rejected', () => {
  assert.match(validateQuestionChoices([{ id: 'a' }, { id: 'a' }], 'a'), /different/);
  assert.match(validateQuestionChoices([{ id: 'a' }, { id: 'b' }], 'missing'), /exactly one/);
});

test('number ranges generate unique exact banks and mixed case pairs match', () => {
  for (const numberMax of NUMBER_RANGES) {
    const items = matchingItems({ category: 'numbers', numberMax });
    assert.deepEqual(items.map(item => Number(item.prompt)), Array.from({ length: numberMax + 1 }, (_, i) => i));
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
  }
  const pairs = matchingItems({ category: 'letters', letterType: 'mixed' });
  assert.equal(pairs.length, 26);
  assert.ok(pairs.every(item => item.prompt.toLowerCase() === item.answer && item.prompt !== item.answer));
  assert.equal(matchingMode({ category: 'unsupported' }).category, 'objects');
});

test('practice recorder separates responses and prevents duplicate completion', () => {
  let n = 0;
  const recorder = createCurriculumProgressRecorder({
    activityId: 'match-garden', skillId: 'visual-discrimination', totalQuestions: 2,
    target: null, id: () => String(++n), now: () => '2026-12-22T00:00:00.000Z',
  });
  recorder.recordResponse('incorrect', 'q1');
  const response = recorder.recordResponse('correct', 'q1');
  assert.equal(response.questionsCompleted, 1);
  assert.equal(response.correctCount, 1);
  assert.equal(response.incorrectCount, 1);
  assert.equal(recorder.complete().eventType, 'session-completed');
  assert.equal(recorder.complete(), null);
});

test('participation-only events do not manufacture graded outcomes', () => {
  const recorder = createCurriculumProgressRecorder({
    activityId: 'little-discoveries', skillId: 'example',
    outcomeTracking: 'participation-only', sessionKind: 'classroom-group', target: null,
  });
  assert.equal(recorder.recordResponse('correct', 'q1'), null);
  const event = recorder.recordParticipation('q1');
  assert.equal(event.correctCount, null);
  assert.equal(event.incorrectCount, null);
  assert.equal(event.participationCount, 1);
  assert.equal(event.sessionKind, 'classroom-group');
});
