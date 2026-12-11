import goldenGate from '../data/golden-gate-attraction.json' with { type: 'json' };

export const carFreePlanningHeading = 'Plan a car-free visit';

export function attractionHighlights(article) {
  return article.data.slug === goldenGate.slug ? goldenGate : undefined;
}

export function articleSourceIds(article) {
  return [...new Set([...(article.data.sources ?? []), ...(attractionHighlights(article)?.sources ?? [])])];
}

export function articleSupplementalContent(article) {
  return attractionHighlights(article) ?? { facts: article.data.facts ?? [], hero: article.data.hero ?? null };
}
