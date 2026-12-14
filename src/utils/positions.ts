import type { ResultTemplate, StoredResult } from "../types/result";
import { computeResults } from "./calculations";

export function computeClassPositions(
  studentIds: string[],
  allResults: Record<string, StoredResult>,
  template: ResultTemplate,
): Map<string, number> {
  // Rank by percentage, not raw total: a pupil with a "no mark" subject has
  // fewer marks obtainable, so raw totals would rank them unfairly low.
  const totals: { id: string; total: number }[] = [];

  for (const id of studentIds) {
    const result = allResults[id];
    if (!result) continue;
    const computed = computeResults(result.marks, template);
    totals.push({ id, total: computed.percentage });
  }

  totals.sort((a, b) => b.total - a.total);

  const positions = new Map<string, number>();
  let rank = 1;
  for (let i = 0; i < totals.length; i++) {
    if (i > 0 && totals[i].total < totals[i - 1].total) {
      rank = i + 1;
    }
    positions.set(totals[i].id, rank);
  }

  return positions;
}

export function toOrdinal(n: number): string {
  const s = ["th", "st", "nd", "rd"] as const;
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}
