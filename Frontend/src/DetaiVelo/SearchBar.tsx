// Types de recherche supportés
export type SearchType =
  | "id"
  | "marque"
  | "couleur"
  | "modele"
  | "genre"
  | "imatriculation";

// Configuration par type : libellé + placeholder
const CONFIG: Record<SearchType, { label: string; placeholder: string }> = {
  id: { label: "ID", placeholder: "ID du vélo" },
  marque: { label: "Marque", placeholder: "Marque (ex: Decathlon)" },
  couleur: { label: "Couleur", placeholder: "Couleur (ex: Rouge)" },
  modele: { label: "Modèle", placeholder: "Modèle (ex: VTT)" },
  genre: { label: "Genre", placeholder: "Genre (ex: Homme)" },
  imatriculation: { label: "Plaque d'imatriculation", placeholder: "n°" },
};

// Props du composant
interface SearchBarProps {
  // Quel champ chercher
  type: SearchType;
  // Valeur du champ (contrôlée par le parent)
  value: string;
  // Callback appelé à chaque frappe
  onChange: (value: string) => void;
  // Callback appelé quand l'utilisateur tape Entrée
  onEnter?: () => void;
}

// Champ de recherche contrôlé, sans bouton ni state interne
function SearchBar({ type, value, onChange, onEnter }: SearchBarProps) {
  const config = CONFIG[type];

  return (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      {/* Libellé du champ */}
      <label
        style={{ minWidth: "5rem", fontSize: "0.875rem", fontWeight: 600 }}
      >
        {config.label}
      </label>

      {/* Champ de saisie contrôlé */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && onEnter) onEnter();
        }}
        placeholder={config.placeholder}
        style={{ padding: "0.5rem", width: "12rem" }}
      />
    </div>
  );
}

export default SearchBar;
