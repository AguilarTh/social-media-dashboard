import "./OverviewCard.css";

export default function OverviewCard({ info }) {
  return (
    <div className="overview-card-container">
      <p className="card-name">{info.metric}</p>

      <img
        src={`/icons/icon-${info.platform}.svg`}
        alt={`${info.platform} logo`}
        className="card-social-media-logo"
      />

      <h2 className="card-number">{info.count}</h2>

      <div className={`card-update ${info.isUp ? "up" : "down"}`}>
        <img
          src={info.isUp ? `/icons/icon-up.svg` : `/icons/icon-down.svg`}
          alt={info.isUp ? "Seta para cima" : "Seta para baixo"}
        />
        <p className="update-number">{info.percentage}%</p>
      </div>
    </div>
  );
}
