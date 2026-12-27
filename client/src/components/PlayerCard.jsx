import { computeEffectiveRating } from "../utils/ratings.js";

const POSITION_COLORS = {
  GK: "#f59e0b",
  CB: "#3b82f6",
  LB: "#3b82f6",
  RB: "#3b82f6",
  CDM: "#10b981",
  CM: "#10b981",
  CAM: "#10b981",
  LW: "#ef4444",
  RW: "#ef4444",
  ST: "#ef4444"
};

function AvatarFallback({ position, isLegend }) {
  const accent = isLegend ? "#eab308" : POSITION_COLORS[position] || "#64748b";

  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      role="img"
      aria-label={`${position || "Player"} silhouette`}
      style={{
        borderRadius: "10px",
        background: "#0f172a",
        border: `1px solid ${accent}`,
        flexShrink: 0
      }}
    >
      {/* Simple licensing-safe silhouette */}
      <circle cx="24" cy="17" r="7" fill={accent} opacity="0.9" />
      <path
        d="M11 41c1.5-8 6.5-13 13-13s11.5 5 13 13"
        fill={accent}
        opacity="0.7"
      />
    </svg>
  );
}

export default function PlayerCard({
  player,
  crowdFavoriteBonus = 0,
  slotLabel,
  onSelect
}) {
  if (!player) return null;

  const ovr = computeEffectiveRating(player, { crowdFavoriteBonus });
  const isLegend = Boolean(player.isLegend || player.clubOrStatus === "LEGEND");

  return (
    <article
      onClick={onSelect ? () => onSelect(player) : undefined}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        borderRadius: "12px",
        border: isLegend ? "1px solid #eab308" : "1px solid #334155",
        background: isLegend ? "#1e1b0b" : "#111827",
        color: "#f8fafc",
        cursor: onSelect ? "pointer" : "default"
      }}
    >
      <AvatarFallback position={player.position} isLegend={isLegend} />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <strong style={{ fontSize: "1rem" }}>{player.name}</strong>
          <span
            style={{
              fontSize: "0.75rem",
              padding: "2px 6px",
              borderRadius: "6px",
              background: "#1f2937"
            }}
          >
            {slotLabel || player.position}
          </span>
          {isLegend && (
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                padding: "2px 6px",
                borderRadius: "6px",
                background: "#eab308",
                color: "#090d16"
              }}
            >
              LEGEND{player.peakEra ? ` · ${player.peakEra}` : ""}
            </span>
          )}
        </div>

        <div style={{ fontSize: "0.85rem", color: "#94a3b8", marginTop: "2px" }}>
          {player.clubOrStatus} · {player.nationality}
          {crowdFavoriteBonus > 0 ? ` · +${crowdFavoriteBonus} Crowd Fav` : ""}
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: "1.35rem", fontWeight: 800, lineHeight: 1 }}>
          {ovr}
        </div>
        <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>OVR</div>
      </div>
    </article>
  );
}