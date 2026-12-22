# Engineering decisions

## 1. Separate content from game mechanics

**Problem:** Adding activities becomes expensive when educational content is tightly coupled to rendering and session logic.

**Approach:** Keep curriculum definitions, activity configuration, and shared progress events separate from game-specific interaction. Match Garden illustrates how multiple content modes can use the same mechanic.

**Tradeoff:** More explicit metadata and validation are required, but new practice content does not need a separate implementation for every mode.

**Example:** [Matching modes](code-samples/matchingModes.js) and [curriculum types](code-samples/curriculumTypes.ts).

## 2. Balance repetition and variation

**Problem:** Repeated prompts or predictable answer positions can reduce the usefulness of a practice activity.

**Approach:** Shuffle question pools, avoid immediate repeats when possible, and distribute correct answers across available positions. Inject the random function to make behavior testable.

**Tradeoff:** Balanced placement is deliberately constrained rather than independent randomness for every question.

**Example:** [Question and answer randomization](code-samples/gameRandomization.js).

## 3. Model practice events without inferring mastery

**Problem:** A game score, reward balance, or classroom aggregate does not establish a child's learning proficiency.

**Approach:** Record structured session events with explicit outcome-tracking and session-context fields. Keep participation-only activities ungraded. Treat persistent practice history as activity records.

**Tradeoff:** Dashboards communicate practice and participation rather than stronger assessment claims.

**Example:** [Progress recorder](code-samples/progressEvents.js).

## 4. Preserve account identity when changing experiences

Personal and Professional accounts are two experiences attached to one identity. Authorization is determined by stored account state and server-controlled access rather than a client-editable role. Removing Professional access should not delete the user's existing collections or child data.

## 5. Separate classroom activity from family data

Collection sessions have their own aggregate event flow. Educators can save or discard session summaries without creating individual learner records. Reusable activity settings are constrained by the capabilities of each game.

## 6. Release changes without discarding existing users

The December overhaul introduced new account and access behavior. Release preparation included migration rehearsals, encrypted backup and restore verification, database regression tests, production migration checks, and a staged frontend deployment. The production branch was subsequently synchronized with the released code and automatic deployment was verified.

This case study describes the engineering approach, not a guarantee that future deployments cannot fail.
