import { useDashboard } from "../context/DashboardContext";

function RoleSwitcher() {
  const { role, setRole, theme, toggleTheme } = useDashboard();

  return (
    <div className="toolbar-group">
      <label className="field-inline">
        <span>Role</span>
        <select value={role} onChange={(e) => setRole(e.target.value as "admin" | "viewer")}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </label>

      <button className="btn btn-secondary" onClick={toggleTheme} type="button">
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}

export default RoleSwitcher;
