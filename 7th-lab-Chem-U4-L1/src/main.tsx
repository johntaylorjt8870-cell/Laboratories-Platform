import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/plex-arabic.css";
import "./styles/katex-lite.css";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
