const EVENT_NAME = 'brinli:curriculum-progress';

function createId() {
  return globalThis.crypto?.randomUUID?.() || `brinli-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Creates an in-memory event recorder; no profile data or durable storage is involved. */
export function createCurriculumProgressRecorder({ activityId, skillId, subskillId = null, difficulty = null, outcomeTracking = 'practice-response', sessionKind = 'child-profile', totalQuestions = 0, target = globalThis.window, now = () => new Date().toISOString(), id = createId }) {
  let sessionId = id();
  let questionsCompleted = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let participationCount = 0;
  let completed = false;

  function send(eventType, outcome, questionId = null, overrides = {}) {
    const event = {
      schemaVersion: 1,
      eventId: id(),
      eventType,
      activityId,
      skillId: overrides.skillId ?? skillId,
      subskillId: overrides.subskillId ?? subskillId,
      difficulty: overrides.difficulty ?? difficulty,
      questionId,
      outcome,
      outcomeTracking,
      sessionId,
      sessionKind: overrides.sessionKind || sessionKind,
      timestamp: now(),
      questionsCompleted,
      totalQuestions: overrides.totalQuestions ?? totalQuestions,
      correctCount: outcomeTracking === 'participation-only' ? null : correctCount,
      incorrectCount: outcomeTracking === 'participation-only' ? null : incorrectCount,
      participationCount,
    };
    if (typeof target?.dispatchEvent === 'function' && typeof target.CustomEvent === 'function') {
      target.dispatchEvent(new target.CustomEvent(EVENT_NAME, { detail: event }));
    }
    return event;
  }

  return {
    get sessionId() { return sessionId; },
    recordResponse(result, questionId, overrides) {
      if (completed || outcomeTracking === 'participation-only') return null;
      if (result === 'correct') { questionsCompleted += 1; correctCount += 1; }
      else if (result === 'incorrect') incorrectCount += 1;
      else return null;
      return send('response', result, questionId, overrides);
    },
    recordParticipation(questionId, overrides) {
      if (completed || outcomeTracking !== 'participation-only') return null;
      questionsCompleted += 1;
      participationCount += 1;
      return send('participation', 'participation', questionId, overrides);
    },
    complete(overrides = {}) {
      if (completed) return null;
      completed = true;
      return send('session-completed', 'session-completed', null, overrides);
    },
    reset(next = {}) {
      sessionId = id();
      questionsCompleted = 0;
      correctCount = 0;
      incorrectCount = 0;
      participationCount = 0;
      completed = false;
      if (next.difficulty !== undefined) difficulty = next.difficulty;
      if (next.sessionKind) sessionKind = next.sessionKind;
      if (next.totalQuestions !== undefined) totalQuestions = next.totalQuestions;
      return sessionId;
    },
  };
}

export function listenForCurriculumProgress(handler, target = globalThis.window) {
  if (typeof target?.addEventListener !== 'function') return () => {};
  const onProgress = (event) => handler(event.detail);
  target.addEventListener(EVENT_NAME, onProgress);
  return () => target.removeEventListener(EVENT_NAME, onProgress);
}

export const CURRICULUM_PROGRESS_EVENT = EVENT_NAME;
