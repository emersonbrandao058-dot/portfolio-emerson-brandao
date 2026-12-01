import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { LanguageProvider } from "./i18n.jsx";
import { Preloader, shouldShowPreloader } from "./Preloader.jsx";
import "./base.css";
import "./preloader.css";
import "./language-switch.css";
import "./portfolio.css";
import "./hero.css";
import "./projects.css";
import "./services.css";
import "./about.css";
import "./faq.css";

// Decidido uma vez, fora do render: o StrictMode monta duas vezes e não pode gastar a primeira visita.
const showPreloader = shouldShowPreloader();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {showPreloader && <Preloader />}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
);
