/*

import { useState } from "react";

// Props attendues : une fonction appelée quand l'utilisateur valide une recherche
interface VeloSearchProps {
  onSearch: (id: number) => void;
}

// Barre de recherche par ID : champ texte + bouton
function VeloSearch({ onSearch }: VeloSearchProps) {
  // Valeur du champ texte (initialement "36")
  const [inputId, setInputId] = useState("36");

  // Convertit le texte en nombre et appelle le callback parent si valide
  const chercher = () => {
    const id = parseInt(inputId, 10);
    if (!isNaN(id)) {
      onSearch(id);
    }
  };

  return (
    <div style={{ marginBottom: "1rem", display: "flex", gap: "0.5rem" }}>
      {/* Champ contrôlé : sa valeur est liée au state inputId */ /*}
      <input
        type="text"
        value={inputId}
        onChange={(e) => setInputId(e.target.value)}
        onKeyDown={(e) => {
          // Valide avec la touche Entrée
          if (e.key === "Enter") chercher();
        }}
        placeholder="ID du vélo"
        style={{ padding: "0.5rem", width: "10rem" }}
      />
      {/* Bouton qui déclenche la même recherche */ /*}
      <button onClick={chercher} style={{ padding: "0.5rem 1rem" }}>
        Chercher
      </button>
    </div>
  );
}

export default VeloSearch; */
