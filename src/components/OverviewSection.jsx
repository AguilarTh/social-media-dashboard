import OverviewCard from "./OverviewCard";
import "./OverviewSection.css";
import { overviewData } from "../data/data";

export default function OverviewSection() {
  return (
    <div className="overview-container">
      <h2 className="overview-tittle">Overview - Today</h2>
      <section className="overview-grid">
        {overviewData.map((item) => (
          <OverviewCard key={item.id} info={item} />
        ))}
      </section>
    </div>
  );
}
