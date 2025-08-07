import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";

export function App() {


  const users = [
    {      
      userName: "midudev",
      name: "Miguel Angel Duran",
      isfollowing: true
    },
    {
      userName: "midu_dev",
      name: "Miguel",
      isfollowing: false
    },
    {
      userName: "Jorge",
      name: "Jorge Daniel",
      isfollowing: true
    },
    {
      userName: "FidelGQ",
      name: "Moyve",
      isfollowing: false
    },
    {
      userName: "mascota akira",
      name: "akira",
      isfollowing: true
    }
  ]
  
  return (
    <section className="App">

    {
      users.map(({ userName, name, isfollowing }) => (
        
          <TwitterFollowCard 
            userName={userName} 
            key={userName}
            initialIsFollowing={isfollowing}
          >
            {name}
          </TwitterFollowCard>
      ))
    }
    </section>
  );
}
