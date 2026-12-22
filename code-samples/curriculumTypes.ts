/** Curriculum content is intentionally independent from game/UI implementation. */
export type DomainId = 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI' | 'VII' | 'VIII';
export type MappingRelationship = 'Playable' | 'Supported' | 'Offline';
export type ReferenceStatus = 'verified-source-hierarchy' | 'domain-only';

export type FloridaStandardReference = {
  /** A Brinli key, not an official Florida-issued identifier. */
  readonly id: string;
  readonly domain: DomainId;
  readonly component?: string;
  readonly standard?: number;
  readonly benchmark?: string;
  readonly referenceStatus: ReferenceStatus;
};

export type CurriculumDomain = {
  readonly id: DomainId;
  readonly name: string;
  readonly sourceId: 'fl-elds-4yo-k-2017';
};

export type DifficultyStep = {
  /** Internally defined ordering; not a Florida developmental rating. */
  readonly level: number;
  readonly name: string;
  readonly learnerTask: string;
  readonly scaffold: string;
};

export type LearningSubskill = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly progression: readonly [DifficultyStep, DifficultyStep, ...DifficultyStep[]];
  readonly standards: readonly string[];
};

export type LearningSkill = {
  readonly id: string;
  readonly name: string;
  readonly categoryId: string;
  readonly subskills: readonly LearningSubskill[];
};

export type LearningCategory = {
  readonly id: string;
  readonly name: string;
  readonly domainIds: readonly DomainId[];
};

export type ActivityId = 'space-quest' | 'match-garden' | 'pattern-path' | 'build-a-word' | 'number-builder' | 'shape-studio' | 'sound-safari' | 'story-trail' | 'science-sort' | 'little-discoveries';
export type OutcomeTracking = 'practice-response' | 'participation-only';

export type ActivityMapping = {
  readonly activityId: ActivityId;
  readonly subskillId: string;
  readonly relationship: MappingRelationship;
  readonly rationale: string;
  readonly boundary: string;
};

/** Child-facing collection labels and activity cards for the Learn page. */
export type LearnCollection = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly subskillIds: readonly string[];
};

export type LearnActivity = {
  readonly activityId: ActivityId;
  readonly title: string;
  readonly childDescription: string;
  readonly art: 'spacequest' | 'garden' | 'pattern' | 'workshop' | 'number-builder' | 'shape-studio' | 'sound-safari' | 'story-trail' | 'science-sort' | 'little-discoveries';
  readonly primarySubskillId: string;
  readonly relatedSubskillIds: readonly string[];
  readonly grownupNotes: readonly { readonly subskillId: string; readonly description: string }[];
  readonly collectionIds: readonly string[];
  /** In-session practice feedback only; never a mastery claim or student record. */
  readonly outcomeTracking: OutcomeTracking;
};

export type ProposedActivity = {
  readonly id: string;
  readonly name: string;
  readonly skillIds: readonly string[];
  readonly mechanic: string;
  readonly progression: readonly [string, string, ...string[]];
  readonly implementationStatus: 'proposed-not-implemented' | 'implemented';
};
