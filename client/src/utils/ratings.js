const clampRating = (value) => Math.max(40, Math.min(99, Math.round(value)));

export function computeEffectiveRating(player, { crowdFavoriteBonus = 0 } = {}) {
  if (!player) return 40;

  const baseRating =
    typeof player.rating === "number"
      ? player.rating
      : computeStatsRating(player.stats);

  // Cap crowd-favorite bonus between 0 and +3 so ratings stay balanced
  const safeBonus = Math.max(0, Math.min(3, Number(crowdFavoriteBonus) || 0));
  return clampRating(baseRating + safeBonus);
}

export function computeStatsRating(stats = {}) {
  const keys = ["pac", "sho", "pas", "dri", "def", "phy"];
  const values = keys
    .map((k) => stats[k])
    .filter((v) => typeof v === "number" && !Number.isNaN(v));

  if (values.length === 0) return 75;
  const avg = values.reduce((sum, v) => sum + v, 0) / values.length;
  return clampRating(avg);
}