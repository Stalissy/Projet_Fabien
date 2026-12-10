// import { useEffect } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Point d'entrée : monte le composant racine App dans le <div id="root">
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// <Select DB="NBS_VELO_TYPE" />
// Récupérer les types

//fetch("/api/NBS_VELO_TYPE")
//  .then((r) => r.json())
//  .then((liste: any[]) => {
//    console.log(liste);
//  });
