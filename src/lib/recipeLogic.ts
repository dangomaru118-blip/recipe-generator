import type { Recipe } from '@/data/recipes';

export interface Filters {
  within10: boolean;
  microwaveOnly: boolean;
  onePanOnly: boolean;
}

export function filterRecipes(
  all: Recipe[],
  selectedIngredients: string[],
  filters: Filters,
): Recipe[] {
  const normalized = selectedIngredients.map(normalize).filter(Boolean);

  const matchesFilters = (recipe: Recipe) =>
    (!filters.within10 || recipe.tags.includes('10分以内')) &&
    (!filters.microwaveOnly || recipe.tags.includes('レンジ可')) &&
    (!filters.onePanOnly || recipe.tags.includes('フライパン1つ'));

  const matchesIngredients = (recipe: Recipe) =>
    normalized.length === 0 ||
    recipe.ingredients.some((ing) => normalized.includes(normalize(ing)));

  const candidates = all.filter((r) => matchesFilters(r) && matchesIngredients(r));

  if (candidates.length > 0) return candidates;

  // Filters may be too strict: relax the filter conditions but keep ingredient matching.
  return all.filter(matchesIngredients);
}

function normalize(value: string): string {
  return value.replace(/\s+/g, '').toLowerCase();
}

export function matchScore(recipe: Recipe, selectedIngredients: string[]): number {
  const normalized = selectedIngredients.map(normalize).filter(Boolean);
  if (normalized.length === 0) return 0;
  return recipe.ingredients.filter((ing) => normalized.includes(normalize(ing))).length;
}

/** 人気度を主軸に、わずかなランダム性（ジッター）を加えた並び順スコア */
export function popularityRank(recipe: Recipe, jitterScale = 1): number {
  return recipe.popularity + Math.random() * jitterScale;
}

export function pickRecipes(
  pool: Recipe[],
  count: number,
  exclude: Set<string>,
  selectedIngredients: string[],
): Recipe[] {
  const fresh = pool.filter((r) => !exclude.has(r.name));
  const source = fresh.length >= count ? fresh : pool;

  // 一致数の多いものを優先し、同点なら人気度＋ランダム性で並べる
  const ranked = [...source].sort((a, b) => {
    const diff = matchScore(b, selectedIngredients) - matchScore(a, selectedIngredients);
    if (diff !== 0) return diff;
    return popularityRank(b) - popularityRank(a);
  });

  return ranked.slice(0, Math.min(count, ranked.length));
}

export function cookpadUrl(name: string): string {
  return `https://cookpad.com/jp/search/${encodeURIComponent(name)}`;
}

export function youtubeUrl(name: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} レシピ`)}`;
}
