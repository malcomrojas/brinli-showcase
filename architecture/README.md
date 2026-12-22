# System architecture

Brinli is a browser-based application with a shared frontend and a managed PostgreSQL backend. This diagram describes the released product conceptually and excludes deployment secrets and infrastructure identifiers.

```mermaid
flowchart TB
    U[Children, families and educators] --> W[React application]
    W --> G[Learning activities]
    W --> P[Personal dashboard]
    W --> E[Professional Workspace]
    G --> C[Curriculum and activity definitions]
    G --> R[Practice event recorder]
    R --> F{Session context}
    F -->|Guest| L[Local experience]
    F -->|Individual practice| P
    F -->|Classroom group| E
    P --> A[Supabase Auth and authorized API]
    E --> A
    A --> D[(PostgreSQL)]
    D --> O[Owner-scoped learner data]
    D --> K[Collections and group summaries]
    H[GitHub] --> V[Vercel builds]
    V --> W
```

## Conceptual data model

```mermaid
erDiagram
    ADULT_ACCOUNT ||--o{ CHILD_PROFILE : owns
    CHILD_PROFILE ||--o{ PRACTICE_SESSION : records
    CHILD_PROFILE ||--o{ REWARD_TRANSACTION : earns
    ADULT_ACCOUNT ||--o{ COLLECTION : owns
    COLLECTION ||--o{ COLLECTION_ITEM : contains
    COLLECTION ||--o{ SHARE_LINK : publishes
    ADULT_ACCOUNT ||--o{ GROUP_SESSION : saves
    GROUP_SESSION ||--o{ GROUP_ACTIVITY_SUMMARY : includes
```

Entity names are conceptual rather than a literal production schema.

## Important boundaries

- The browser uses a publishable key; privileged credentials belong outside client code.
- Authenticated identity and database ownership determine access. Workspace entitlements are checked server-side.
- Progress events distinguish individual practice from group activity. Guest play does not require a child account.
- Group-session recording uses aggregate outcomes and explicit save behavior rather than identifiable learner records.
- Share links are scoped and revocable; stored token digests avoid exposing raw share tokens in database records.
- The curriculum model describes practice opportunities, not proof of developmental mastery.

## Request lifecycle

1. The adult authenticates using an email or Google identity.
2. The application loads account-scoped capabilities and profiles.
3. A learner or educator configures and launches an available activity.
4. The activity emits structured events.
5. Session context determines whether events contribute to individual practice or a group summary.
6. Database permissions and ownership checks control authorized persistence.

## Delivery

GitHub is the source of truth for production application code. Vercel builds the frontend from the production branch. Database changes are separately reviewed and tested before applying them to the live environment.
