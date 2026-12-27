import { POOLS } from "../data/pools.js";

export default function PoolSelector({
  selectedPools = ["GLOBAL"],
  includeLegends = false,
  onChangePools,
  onToggleLegends
}) {
  const isGlobal =
    selectedPools.includes("GLOBAL") || selectedPools.length === 0;

  function handlePoolClick(poolId) {
    if (!onChangePools) return;

    if (poolId === "GLOBAL") {
      onChangePools(["GLOBAL"]);
      return;
    }

    const withoutGlobal = selectedPools.filter((id) => id !== "GLOBAL");
    const exists = withoutGlobal.includes(poolId);
    const next = exists
      ? withoutGlobal.filter((id) => id !== poolId)
      : [...withoutGlobal, poolId];

    onChangePools(next.length > 0 ? next : ["GLOBAL"]);
  }

  return (
    <section
      aria-label="Player Pool Selector"
      style={{
        padding: "12px",
        borderRadius: "12px",
        border: "1px solid #334155",
        background: "#111827",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {POOLS.map((pool) => {
          const active =
            pool.id === "GLOBAL" ? isGlobal : selectedPools.includes(pool.id);

          return (
            <button
              key={pool.id}
              type="button"
              onClick={() => handlePoolClick(pool.id)}
              aria-pressed={active}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: active ? "1px solid #38bdf8" : "1px solid #475569",
                background: active ? "#0c4a6e" : "#1e293b",
                color: "#f8fafc",
                cursor: "pointer",
                fontSize: "0.85rem"
              }}
            >
              {pool.label}
            </button>
          );
        })}
      </div>

      <label
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "0.9rem",
          cursor: "pointer"
        }}
      >
        <input
          type="checkbox"
          checked={Boolean(includeLegends)}
          onChange={(e) => onToggleLegends && onToggleLegends(e.target.checked)}
        />
        Include Legends pool (opt-in)
      </label>
    </section>
  );
}