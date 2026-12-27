import { autoBuildSquad } from "../utils/autobuilder.js";
import PlayerCard from "./PlayerCard.jsx";

export default function PitchView({
  squad = [],
  formation = "4-3-3",
  crowdFavorites = {},
  onChangeFormation,
  onAutoBuild,
  onSelectPlayer
}) {
  const built = autoBuildSquad(squad, { formation, crowdFavorites });

  return (
    <section
      aria-label="Pitch View"
      style={{
        padding: "14px",
        borderRadius: "14px",
        border: "1px solid #1e293b",
        background: "linear-gradient(180deg, #064e3b 0%, #065f46 100%)",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        gap: "14px"
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px"
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "1.1rem" }}>
            Starting XI ({built.formation}) · Avg {built.avgOvr} OVR
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "#d1fae5" }}>
            {built.explanation[0] || "Ready for squad selection."}
          </p>
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <select
            value={formation}
            onChange={(e) => onChangeFormation && onChangeFormation(e.target.value)}
            aria-label="Formation"
            style={{
              padding: "6px 10px",
              borderRadius: "8px",
              border: "1px solid #a7f3d0",
              background: "#022c22",
              color: "#f8fafc"
            }}
          >
            <option value="4-3-3">4-3-3</option>
            <option value="4-4-2">4-4-2</option>
          </select>

          <button
            type="button"
            onClick={() => onAutoBuild && onAutoBuild(built)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              background: "#facc15",
              color: "#090d16",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Auto-Build Best XI
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: "10px"
        }}
      >
        {built.startingXI.map((player) => (
          <PlayerCard
            key={`${player.slot}-${player.id}`}
            player={player}
            slotLabel={player.slot}
            crowdFavoriteBonus={crowdFavorites[player.id] || 0}
            onSelect={onSelectPlayer}
          />
        ))}
      </div>

      {built.explanation.length > 1 && (
        <ul
          style={{
            margin: 0,
            paddingLeft: "18px",
            fontSize: "0.82rem",
            color: "#ecfdf5"
          }}
        >
          {built.explanation.slice(1).map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>
      )}

      {built.bench.length > 0 && (
        <div>
          <h3 style={{ margin: "0 0 8px", fontSize: "0.95rem" }}>
            Bench ({built.bench.length})
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "10px"
            }}
          >
            {built.bench.map((player) => (
              <PlayerCard
                key={`bench-${player.id}`}
                player={player}
                slotLabel="SUB"
                crowdFavoriteBonus={crowdFavorites[player.id] || 0}
                onSelect={onSelectPlayer}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}