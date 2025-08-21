// src/App.jsx
 import "./App.css";

import UserCard from "./components/UserCard.jsx"

// Import  images
import abanobImg from "./assets/images/abanob.webp"
import omarImg from "./assets/images/Omar.avif"

function App() {
  const team = [
    { name: "Mariam Ashraf", role: "Software Engineer" },
    { name: "Abanob", role: "UI/UX Designer", image: abanobImg },
    { name: "Menna", role: "Product Manager" },
    { name: "Omar", role: "Backend Developer", image: omarImg },
    { name: "Sameh", role: "Customer Relations" },
    { name: "Mohammed", role: "Marketing Manager" },

  ]

  return (
    <div>
      <h1>UserCard-Practice</h1>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {team.map((member, index) => (
          <UserCard
            key={index}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </div>
  )
}

export default App
