import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";

export function App() {
  const twitchMidudev = {
    isFollowing: true,
    userName: "twitch/midudev",
    name: "Jorge Daniel",
  };

  return (
    <section className="App">
      <TwitterFollowCard  twitchMidudev {...twitchMidudev} />

      <TwitterFollowCard  userName="midudev" name="Jorge Daniel" />
    </section>
  );
}
