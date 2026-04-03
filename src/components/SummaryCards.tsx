import { useDashboard } from "../context/DashboardContext";
import { formatCurrency } from "../utils/format";

function SummaryCards() {
  const { summary } = useDashboard();

  const cards = [
    { title: "Total Balance", value: summary.totalBalance, className: "balance" },
    { title: "Total Income", value: summary.totalIncome, className: "income" },
    { title: "Total Expenses", value: summary.totalExpenses, className: "expense" }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article key={card.title} className={`summary-card ${card.className}`}>
          <p>{card.title}</p>
          <h3>{formatCurrency(card.value)}</h3>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;
