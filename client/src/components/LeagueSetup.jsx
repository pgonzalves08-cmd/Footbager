import PoolSelector from "./PoolSelector.jsx";

const TIMER_OPTIONS = [15, 30, 45];

export default function LeagueSetup({
  config,
  onChangeConfig,
  onCreateLeague
}) {
  const safeConfig = {
    leagueName: "Sunday Draft League",
    budget: 200,
    timerSeconds: 30,
    minManagers: 2,
    selectedPools: ["GLOBAL"],
    includeLegends: false,
    ...config
  };

  function updateField(field, value) {
    if (!onChangeConfig) return;
    onChangeConfig({ ...safeConfig, [field]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validManagers = Math.max(2, Number(safeConfig.minManagers) || 2);
    const validBudget = Math.max(50, Number(safeConfig.budget) || 200);
    const validTimer = TIMER_OPTIONS.includes(Number(safeConfig.timerSeconds))
      ? Number(safeConfig.timerSeconds)
      : 30;

    const normalized = {
      ...safeConfig,
      minManagers: validManagers,
      budget: validBudget,
      timerSeconds: validTimer
    };

    if (onCreateLeague) onCreateLeague(normalized);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: "16px",
        borderRadius: "12px",
        border: "1px solid #334155",
        background: "#111827",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
      }}
    >
      <h2 style={{ margin: 0, fontSize: "1.15rem" }}>League Host Setup</h2>

      <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <span>League Name</span>
        <input
          type="text"
          value={safeConfig.leagueName}
          onChange={(e) => updateField("leagueName", e.target.value)}
          required
          style={{ padding: "8px", borderRadius: "8px", border: "1px solid #475569", background: "#0f172a", color: "#f8fafc" }}
        />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "10px" }}>
        <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span>Budget per Manager</span>
          <input
            type="number"
            min={50}
            step={10}
            value={safeConfig.budget}
            onChange={(e) => updateField("budget", Number(e.target.value))}
            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #475569", background: "#0f172a", color: "#f8fafc" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span>Bid Timer (sec)</span>
          <select
            value={safeConfig.timerSeconds}
            onChange={(e) => updateField("timerSeconds", Number(e.target.value))}
            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #475569", background: "#0f172a", color: "#f8fafc" }}
          >
            {TIMER_OPTIONS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}s
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span>Min Managers</span>
          <input
            type="number"
            min={2}
            max={20}
            value={safeConfig.minManagers}
            onChange={(e) => updateField("minManagers", Number(e.target.value))}
            style={{ padding: "8px", borderRadius: "8px", border: "1px solid #475569", background: "#0f172a", color: "#f8fafc" }}
          />
        </label>
      </div>

      <PoolSelector
        selectedPools={safeConfig.selectedPools}
        includeLegends={safeConfig.includeLegends}
        onChangePools={(nextPools) => updateField("selectedPools", nextPools)}
        onToggleLegends={(nextVal) => updateField("includeLegends", nextVal)}
      />

      <button
        type="submit"
        style={{
          padding: "10px 14px",
          borderRadius: "8px",
          border: "none",
          background: "#22c55e",
          color: "#052e16",
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        Create League Room
      </button>
    </form>
  );
}