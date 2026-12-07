import type { Schemas } from "@/lib/api/client";

export type ConceptConfidence = Schemas["ConceptConfidence"];
export type ConfidenceArea = { topic_area: string; mean: number; concepts: ConceptConfidence[] };

/** Groups per-concept confidence by topic area and works out each area's mean score, for display
 * only (docs/frontend.md §5.6). Areas keep the order their first concept appears in. */
export function groupByArea(concepts: ConceptConfidence[]): ConfidenceArea[] {
  const order: string[] = [];
  const byArea = new Map<string, ConceptConfidence[]>();
  for (const concept of concepts) {
    const list = byArea.get(concept.topic_area);
    if (list) {
      list.push(concept);
    } else {
      byArea.set(concept.topic_area, [concept]);
      order.push(concept.topic_area);
    }
  }
  return order.map((area) => {
    const list = byArea.get(area) ?? [];
    const mean = list.reduce((sum, concept) => sum + concept.score, 0) / list.length;
    return { topic_area: area, mean, concepts: list };
  });
}

/** A 0..1 score as a whole-number percent for display. */
export function toPercent(score: number): number {
  return Math.round(score * 100);
}
