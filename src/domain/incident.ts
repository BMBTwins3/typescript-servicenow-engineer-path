export type Impact = 1 | 2 | 3;
export type Urgency = 1 | 2 | 3;
export type Priority = 1 | 2 | 3 | 4 | 5;

export interface IncidentInput {
  readonly number: string;
  readonly shortDescription: string;
  readonly impact: Impact;
  readonly urgency: Urgency;
  readonly openedByVip: boolean;
}

export interface TriageDecision {
  readonly priority: Priority;
  readonly reasons: readonly string[];
}
