export function buildAuctionPool({
  livePlayers = [],
  legends = [],
  selectedPools = ["GLOBAL"],
  includeLegends = false
}) {
  const usesGlobal =
    !Array.isArray(selectedPools) ||
    selectedPools.length === 0 ||
    selectedPools.includes("GLOBAL");

  const filteredLive = usesGlobal
    ? livePlayers
    : livePlayers.filter((player) =>
        (player.leagues || []).some((tag) => selectedPools.includes(tag))
      );

  const filteredLegends = includeLegends
    ? usesGlobal
      ? legends
      : legends.filter((player) =>
          (player.leagues || []).some((tag) => selectedPools.includes(tag))
        )
    : [];

  // Re-verify uniqueness by id so multi-league players never duplicate in auctions
  const byId = new Map();
  for (const player of [...filteredLive, ...filteredLegends]) {
    if (player && player.id && !byId.has(player.id)) {
      byId.set(player.id, player);
    }
  }

  return Array.from(byId.values());
}