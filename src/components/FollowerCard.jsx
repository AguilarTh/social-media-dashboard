import "./FollowerCard.css";

export default function FollowerCard({ info }) {
  return (
    <div className={`card-container ${info.platform}`}>
      {/* <hr/> a classe HR é pra quebrar de linha de texto, nn usar para puro visual */}
      <div className="social-media-type">
        <img
          // Entender melhor o do pq a pasta public
          src={`/icons/icon-${info.platform}.svg`}
          alt={`${info.platform} logo`}
        />
        <p>{info.username}</p>
      </div>

      <div className="followers-box">
        <h2 className="number-followers-box">{info.followers}</h2>
        <p className="followers-text-box">{info.followersText}</p>
      </div>

      <div className={`followers-update ${info.isUp ? "up" : "down"}`}>
        <img
          src={info.isUp ? `/icons/icon-up.svg` : `/icons/icon-down.svg`}
          alt={info.isUp ? "Seta para cima" : "Seta para baixo"}
        />
        <p>{info.today} Today</p>
      </div>
    </div>
  );
}
