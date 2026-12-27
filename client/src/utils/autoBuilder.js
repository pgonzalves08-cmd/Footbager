import { computeEffectiveRating } from "./ratings.js";

const FORMATIONS = {
  "4-3-3": { GK: 1, CB: 2, LB: 1, RB: 1, CM: 3, LW: 1, ST: 1, RW: 1 },
  "4-4-2": { GK: 1, CB: 2, LB: 1, RB: 1, CM: 4, ST: 2 }
};

const FALLBACK_SLOTS = {
  CAM: ["CM", "LW", "RW", "ST"],
  CDM: ["CM", "CB"],
  LM: ["LW", "CM"],
  RM: ["RW", "CM"],
  LW: ["LM", "ST", "CM"],
  RW: ["RM", "ST", "CM"],
  ST: ["LW", "RW", "CM"],
  CM: ["CAM", "CDM", "LW", "RW"],
  CB: ["LB", "RB", "CDM"],
  LB: ["CB", "LM"],
  RB: ["CB", "RM"],
  GK: []
};

export function autoBuildSquad(players = [], { formation = "4-3-3", crowdFavorites = {} } = {}) {
  const slots = FORMATIONS[formation] || FORMATIONS["4-3-3"];
  const scored = players
    .map((p) => ({
      ...p,
      effectiveRating: computeEffectiveRating(p, {
        crowdFavoriteBonus: crowdFavorites[p.id] || 0
      })
    }))
    .sort((a, b) => b.effectiveRating - a.effectiveRating);

  const usedIds = new Set();
  const startingXI = [];
  const reasons = [];

  for (const [role, count] of Object.entries(slots)) {
    for (let i = 0; i < count; i += 1) {
      const candidates = [role, ...(FALLBACK_SLOTS[role] || [])];
      const pick = scored.find(
        (p) => !usedIds.has(p.id) && candidates.includes(p.position)
      );
      if (pick) {
        usedIds.add(pick.id);
        startingXI.push({ ...pick, slot: role });
        if (pick.position !== role) {
          reasons.push(`${pick.name} covered ${role} (natural ${pick.position}).`);
        }
      }
    }
  }

  // Fill any remaining XI spots if pool/squad is small, then pick up to 5 subs
  for (const p of scored) {
    if (startingXI.length >= 11) break;
    if (!usedIds.has(p.id)) {
      usedIds.add(p.id);
      startingXI.push({ ...p, slot: p.position || "UTIL" });
    }
  }

  const bench = scored.filter((p) => !usedIds.has(p.id)).slice(0, 5);
  const avgOvr =
    startingXI.length > 0
      ? Math.round(
          startingXI.reduce((sum, p) => sum + p.effectiveRating, 0) / startingXI.length
        )
      : 0;

  return {
    formation: FORMATIONS[formation] ? formation : "4-3-3",
    startingXI,
    bench,
    avgOvr,
    explanation: [
      `Built ${FORMATIONS[formation] ? formation : "4-3-3"} with ${startingXI.length} starters (avg ${avgOvr} OVR) and ${bench.length} bench options.`,
      ...reasons
    ]
  };
}