import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { useDashboard } from "../context/DashboardContext";
import { formatCurrency } from "../utils/format";

const CHART_COLORS = ["#0f766e", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6", "#10b981"];

function ChartSection() {
  const { balanceTrend, categoryBreakdown } = useDashboard();

  return (
    <section className="chart-grid">
      <article className="panel">
        <div className="panel-header">
          <h3>Balance Trend</h3>
          <p>Monthly net balance movement</p>
        </div>
        <div className="chart-wrap">
          {balanceTrend.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-grid)" />
                <XAxis dataKey="month" stroke="var(--color-muted)" />
                <YAxis stroke="var(--color-muted)" />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid var(--color-border)",
                    background: "var(--color-surface)"
                  }}
                />
                <Line type="monotone" dataKey="balance" stroke="#0f766e" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty">No trend data available.</div>
          )}
        </div>
      </article>

      <article className="panel">
        <div className="panel-header">
          <h3>Spending Breakdown</h3>
          <p>Category distribution of expenses</p>
        </div>
        <div className="chart-wrap">
          {categoryBreakdown.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryBreakdown} dataKey="value" nameKey="category" innerRadius={45} outerRadius={80}>
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={entry.category} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty">No expense categories yet.</div>
          )}
        </div>
      </article>
    </section>
  );
}

export default ChartSection;
