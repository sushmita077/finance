import { useDashboard } from "../context/DashboardContext";
import { formatCurrency } from "../utils/format";

function InsightsPanel() {
  const { highestSpendingCategory, monthComparison, transactions } = useDashboard();
  const change = monthComparison.currentMonth - monthComparison.previousMonth;
  const changeDirection = change > 0 ? "up" : change < 0 ? "down" : "flat";

  return (
    <section className="panel insights-panel">
      <div className="panel-header">
        <h3>Insights</h3>
        <p>Quick interpretation of your data</p>
      </div>

      <div className="insights-grid">
        <article className="insight-card">
          <h4>Highest Spending Category</h4>
          <p>{highestSpendingCategory}</p>
        </article>
        <article className="insight-card">
          <h4>Monthly Comparison</h4>
          <p>
            {changeDirection === "flat" ? "No change" : changeDirection === "up" ? "Increased" : "Decreased"} by{" "}
            {formatCurrency(Math.abs(change))}
          </p>
        </article>
        <article className="insight-card">
          <h4>Total Transactions</h4>
          <p>{transactions.length}</p>
        </article>
      </div>
    </section>
  );
}

export default InsightsPanel;
