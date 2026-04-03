import ChartSection from "../components/ChartSection";
import InsightsPanel from "../components/InsightsPanel";
import SummaryCards from "../components/SummaryCards";

function DashboardPage() {
  return (
    <>
      <SummaryCards />
      <ChartSection />
      <InsightsPanel />
    </>
  );
}

export default DashboardPage;
