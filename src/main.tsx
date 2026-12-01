import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./site/App";
import "./site/styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing #root application mount.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
