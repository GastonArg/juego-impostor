import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/main.css"; // 👈 ESTO ES CLAVE
import "./styles/ui.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
