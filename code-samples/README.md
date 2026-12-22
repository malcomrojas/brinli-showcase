# Selected source code

These modules are extracted from the Brinli application, with file paths adapted for this showcase. They contain no live data, database credentials, or external service calls.

| Module | Demonstrates |
| --- | --- |
| [gameRandomization.js](gameRandomization.js) | Testable shuffling, question sequencing, balanced answer choices and validation |
| [matchingModes.js](matchingModes.js) | Configurable content generation and learning-skill mapping |
| [progressEvents.js](progressEvents.js) | In-memory event recording, injected dependencies and session boundaries |
| [curriculumTypes.ts](curriculumTypes.ts) | Typed learning-domain and activity contracts |

[Standalone tests](../tests/samples.test.js) exercise the JavaScript examples using Node's built-in test runner. They are adapted for this public case study; they are not the complete production test suite.

Run `npm test` from the repository root. No environment variables, backend setup, or dependencies are necessary.

The complete product is available at [brinli.com](https://brinli.com/).
