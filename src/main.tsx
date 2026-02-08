import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { TamboProvider } from "@tambo-ai/react";
import { HungryCard } from "./components/HungryCard";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TamboProvider
      apiKey={import.meta.env.VITE_TAMBO_API_KEY}
      components={[HungryCard]}
      thread={{ generateName: false }}
    >
      <App />
    </TamboProvider>
  </React.StrictMode>
);
