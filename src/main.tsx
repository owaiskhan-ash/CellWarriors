import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { registerOfflineWorker } from "@/lib/space/offline";

// chapters can be kept on the device; the worker only stores what was asked for
registerOfflineWorker();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
