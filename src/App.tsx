import { useState, useEffect } from "react";
import "./App.css";

type Card = {
  emoji: string;
  title: string;
  desc: string;
};

export default function App() {
  const [input, setInput] = useState("");
  const [cards, setCards] = useState<Card[]>([]);
  const [typing, setTyping] = useState(false);

  const decideUI = (text: string) => {
    const value = text.toLowerCase();

    if (value.includes("hungry")) {
      setCards([
        { emoji: "🍔", title: "Order Food", desc: "Find nearby restaurants" },
        { emoji: "🥗", title: "Healthy Meal", desc: "Quick healthy options" },
        { emoji: "☕", title: "Snacks", desc: "Light snacks & drinks" },
      ]);
    } else if (value.includes("tired") || value.includes("sleepy")) {
      setCards([
        { emoji: "😴", title: "Take a Break", desc: "Rest for 10 minutes" },
        { emoji: "🎧", title: "Play Music", desc: "Focus & relax music" },
      ]);
    } else if (value.includes("happy")) {
      setCards([
        { emoji: "🎉", title: "Celebrate", desc: "Enjoy the moment" },
        { emoji: "📸", title: "Capture It", desc: "Take a photo or memory" },
      ]);
    } else if (value.includes("bored")) {
      setCards([
        { emoji: "🎮", title: "Play a Game", desc: "Quick fun ideas" },
        { emoji: "📺", title: "Watch Something", desc: "Trending videos" },
      ]);
    } else if (value.includes("stressed")) {
      setCards([
        { emoji: "🧘", title: "Relax", desc: "Breathing exercise" },
        { emoji: "🌿", title: "Take a Walk", desc: "Clear your mind" },
      ]);
    } else if (value.trim().length > 0) {
      setCards([
        {
          emoji: "💡",
          title: "Try Saying",
          desc: "I'm hungry, tired, bored, happy, stressed",
        },
      ]);
    } else {
      setCards([]);
    }
  };

  // Typing indicator UX
  useEffect(() => {
    if (!input) {
      setTyping(false);
      return;
    }

    setTyping(true);
    const timer = setTimeout(() => {
      setTyping(false);
    }, 600);

    decideUI(input);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div className="app">
      <h1>🗣️ The UI Talks Back</h1>
      <p className="subtitle">
        Type naturally. The UI reacts visually.
      </p>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try: I'm hungry / bored / stressed"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              decideUI(input);
            }
          }}
        />
      </div>

      {typing && <p className="typing">UI is thinking… 🤔</p>}

      {cards.length === 0 && !typing && (
        <p className="hint">Start typing to see the UI respond ✨</p>
      )}

      <div className="card-grid">
        {cards.map((card, i) => (
          <div key={i} className="card fade-in">
            <div className="emoji">{card.emoji}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
