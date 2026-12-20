import type { IncidentInput, Priority, TriageDecision } from "../domain/incident.js";

/**
 * Pure domain logic: easy to test locally and easy to translate into a Script Include.
 * Keep platform calls (GlideRecord, gs, current) outside this function.
 */
export function triageIncident(incident: IncidentInput): TriageDecision {
  const reasons: string[] = [];
  const matrix: Record<IncidentInput["impact"], Record<IncidentInput["urgency"], Priority>> = {
    1: { 1: 1, 2: 2, 3: 3 },
    2: { 1: 2, 2: 3, 3: 4 },
    3: { 1: 3, 2: 4, 3: 5 }
  };

  let priority = matrix[incident.impact][incident.urgency];
  reasons.push(`Impact ${incident.impact} and urgency ${incident.urgency} produce P${priority}.`);

  if (incident.openedByVip && priority > 2) {
    priority = (priority - 1) as Priority;
    reasons.push("VIP requester raises the priority one level.");
  }

  return { priority, reasons };
}
