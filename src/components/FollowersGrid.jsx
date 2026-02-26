import FollowerCard from "./FollowerCard";
import "./FollowersGrid.css";
import { followersData } from "../data/data";

export default function FollowersGrid() {
  return (
    <section className="followers-grid">
      {followersData.map((item) => (
        <FollowerCard key={item.id} info={item} />
      ))}
    </section>
  );
}
