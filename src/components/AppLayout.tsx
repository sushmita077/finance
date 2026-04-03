import { NavLink, Outlet } from "react-router-dom";
import { useDashboard } from "../context/DashboardContext";
import RoleSwitcher from "./RoleSwitcher";

function AppLayout() {
  const { role } = useDashboard();

  const navItems = [
    { to: "/", label: "Overview", end: true },
    { to: "/analytics", label: "Analytics" },
    { to: "/transactions", label: "Transactions" },
    { to: "/insights", label: "Insights" }
  ];

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <h1>Finance Dashboard</h1>
          <p className="subtitle">
            Track your financial activity with mock data. Current role: <strong>{role.toUpperCase()}</strong>
          </p>
        </div>
        <RoleSwitcher />
      </header>

      <nav className="feature-nav" aria-label="Dashboard features">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `feature-link${isActive ? " active" : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </main>
  );
}

export default AppLayout;
