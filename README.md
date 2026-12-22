# Brinli | Software Engineering Portfolio

**Early learning, made interactive.**

[Live application](https://brinli.com/) · [Explore learning activities](https://brinli.com/learn) · [Product roadmap](https://brinli.com/roadmap)

A full-stack educational web application for children ages 4–6, families, and educators. Brinli combines configurable learning games, curriculum-based practice, personalized learner profiles, and tools for professional learning environments.

**Project by [Malcom Rojas](https://github.com/malcomrojas) · Live public beta · Active development since August 2026**

| 7 playable games | 111 application tests | 5 SQL regression suites |
| :---: | :---: | :---: |
| Interactive early learning | Visual refinement release validation | Database release validation |

## Project overview

Brinli started as a single matching activity and evolved into a deployed educational platform. The engineering challenge is to support playful guest experiences and persistent, account-owned learning tools without conflating classroom activity with individual child progress.

| Learners | Families | Educators |
| --- | --- | --- |
| Guest-friendly activities | Adult authentication | Professional Workspace |
| Matching, patterns, literacy and math | Individual child profiles | Favorites and collections |
| Touch-friendly interaction | Saved practice and rewards | Configurable activity sequences |
| Personal learning pets | Personal learning dashboard | Shareable lessons and group summaries |

The live library includes Space Quest, Match Garden, Pattern Path, Build-a-Word, Number Builder, Shape Studio, and Sound Safari. Story Trail, Science Sort, and Little Discoveries remain gated as upcoming activities.

## Technical stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, JavaScript, TypeScript, Vite, responsive CSS |
| Backend | Supabase, PostgreSQL, authenticated database functions |
| Authentication | Email/password and Google OAuth |
| Data access | Row-level security and owner-scoped records |
| Interaction | SVG artwork, Web Audio API, browser speech synthesis |
| Quality | Vitest, React Testing Library, SQL regression testing |
| Delivery | GitHub and Vercel |

## Engineering highlights

- **Shared visual system:** Locally stored, licensed illustrations keep object clues consistent between games, and Lucide handles interface icons. The refresh preserves Pip, the learning pets, and the original game identities.
- **Reusable learning engine:** Content, game logic, curriculum metadata, and progress events are separated for easier expansion.
- **Configurable activities:** Match Garden supports objects, number ranges, and letter case options; collection settings respect each activity's supported capabilities.
- **Account-based data architecture:** Adult identities are separated from child profiles. Personal and Professional experiences use the same account.
- **Professional tools:** Reusable activity collections, revocable sharing, and explicitly saved group summaries.
- **Privacy-aware progress:** Individual practice and classroom summaries are separate; outcomes are not represented as clinical assessments or mastery.
- **Deployment discipline:** Reviewed database changes, restore verification, regression testing, and automatic production deployments.

## Explore the engineering work

| Resource | What it demonstrates |
| --- | --- |
| [System architecture](architecture/README.md) | Application layers, data flows, and authorization boundaries |
| [Code samples](code-samples/README.md) | Selected production modules and a standalone test harness |
| [Engineering decisions](ENGINEERING.md) | Design tradeoffs and implementation challenges |
| [Testing strategy](TESTING.md) | Test coverage, release validation, and limitations |
| [Development timeline](CHANGELOG.md) | Documented milestones from actual private development |
| [Product walkthrough](screenshots/README.md) | Live pages to explore and screenshot guide |

### Run the standalone sample tests

The examples use Node.js 20+ and have no third-party dependencies.

```bash
npm test
```

This showcase contains selected, reviewed source excerpts and an independent test harness. It is not the deployable production codebase.

## Project boundaries

Brinli references Florida early learning standards and is intended for educational practice. It is not a diagnostic or clinical assessment system. Professional role labels are self-reported.

The production repository remains private. This public case study excludes credentials, live account records, and operational recovery documentation. Development milestones reflect recorded work rather than simulated historical commits.

---

[Visit Brinli](https://brinli.com/) · [GitHub profile](https://github.com/malcomrojas)
