import type { Velo } from "./mainDetailVelo";

// Nombre maximum de vélos affichés dans la liste
const MAX_ITEMS = 500;

// Style partagé par toutes les cellules du tableau (évite la répétition)
const cellStyle: React.CSSProperties = { padding: "0.4rem", textAlign: "left" };

// Props attendues par le composant
interface VeloListProps {
  resultats: Velo[];
  veloSelectionne: Velo | null;
  onSelect: (velo: Velo) => void;
}

// ── Sous-composant : une ligne <tr> = un vélo, cliquable ──
function LigneVelo({
  velo,
  selectionne,
  onSelect,
}: {
  velo: Velo;
  selectionne: boolean;
  onSelect: (velo: Velo) => void;
}) {
  return (
    <tr
      onClick={() => onSelect(velo)}
      style={{
        cursor: "pointer",
        borderBottom: "1px solid #ccc",
        backgroundColor: selectionne ? "#e8f0fe" : "transparent",
      }}
    >
      <td style={cellStyle}>{velo.id}</td>
      <td style={cellStyle}>{velo.NBS_VELO_TYPEVELO || "—"}</td>
      <td style={cellStyle}>{velo.NBS_VELO_MARQUE || "—"}</td>
      <td style={cellStyle}>{velo.NBS_VELO_COULEUR || "—"}</td>
      <td style={cellStyle}>{velo.NBS_VELO_GENRE || "—"}</td>
    </tr>
  );
}

// ── Sous-composant : l'en-tête du tableau ──
function EnTeteListe() {
  return (
    <thead>
      <tr style={{ borderBottom: "2px solid #333" }}>
        <th style={cellStyle}>ID</th>
        <th style={cellStyle}>Type de vélo</th>
        <th style={cellStyle}>Marque</th>
        <th style={cellStyle}>Couleur</th>
        <th style={cellStyle}>Genre</th>
      </tr>
    </thead>
  );
}

// ── Composant principal : conteneur + titre + tableau scrollable ──
function VeloList({ resultats, veloSelectionne, onSelect }: VeloListProps) {
  if (resultats.length === 0) return null;

  const affiches = resultats.slice(0, MAX_ITEMS);

  return (
    <div style={{ width: "40%", flexShrink: 0 }}>
      <h3 style={{ marginBottom: "0.5rem", fontSize: "1rem" }}>
        {resultats.length} résultat{resultats.length > 1 ? "s" : ""}
      </h3>

      <div style={{ maxHeight: "50vh", overflowY: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.8rem",
          }}
        >
          <EnTeteListe />
          <tbody>
            {affiches.map((v) => (
              <LigneVelo
                key={v.id}
                velo={v}
                selectionne={veloSelectionne?.id === v.id}
                onSelect={onSelect}
              />
            ))}
          </tbody>
        </table>
      </div>

      {resultats.length > MAX_ITEMS && (
        <p style={{ color: "#999", fontSize: "0.8rem", marginTop: "0.5rem" }}>
          Affichage limité aux {MAX_ITEMS} premiers résultats.
        </p>
      )}
    </div>
  );
}

export default VeloList;
