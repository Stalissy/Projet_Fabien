import type { Velo } from "./mainDetailVelo";

// Nombre maximum de vélos affichés dans la liste
const MAX_ITEMS = 500;

// Props attendues par le composant
interface VeloListProps {
  // Liste complète des résultats de recherche
  resultats: Velo[];
  // Vélo actuellement sélectionné (pour surligner la ligne)
  veloSelectionne: Velo | null;
  // Callback appelé quand l'utilisateur clique sur une ligne
  onSelect: (velo: Velo) => void;
}

// Liste des résultats : tableau compact, scrollable, limité à 500 lignes
function VeloList({ resultats, veloSelectionne, onSelect }: VeloListProps) {
  // Si aucun résultat, ne rien afficher
  if (resultats.length === 0) return null;

  // Ne garder que les 500 premiers résultats pour limiter le rendu
  const affiches = resultats.slice(0, MAX_ITEMS);

  return (
    // Conteneur : prend 30% de la largeur, ne se réduit pas
    <div style={{ width: "40%", flexShrink: 0 }}>
      {/* Titre avec le nombre total de résultats */}
      <h3 style={{ marginBottom: "0.5rem", fontSize: "1rem" }}>
        {resultats.length} résultat{resultats.length > 1 ? "s" : ""}
      </h3>

      {/* Zone scrollable : si la liste dépasse 60% de la hauteur écran, elle scrolle */}
      <div style={{ maxHeight: "50vh", overflowY: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.8rem",
          }}
        >
          {/* En-tête du tableau */}
          <thead>
            <tr style={{ borderBottom: "2px solid #333" }}>
              <th style={{ padding: "0.4rem", textAlign: "left" }}>ID</th>
              <th style={{ padding: "0.4rem", textAlign: "left" }}>
                Type de vélo
              </th>
              <th style={{ padding: "0.4rem", textAlign: "left" }}>Marque</th>
              <th style={{ padding: "0.4rem", textAlign: "left" }}>Couleur</th>
              <th style={{ padding: "0.4rem", textAlign: "left" }}>Genre</th>
            </tr>
          </thead>

          {/* Corps du tableau : une ligne par vélo */}
          <tbody>
            {affiches.map((v) => (
              <tr
                key={v.id}
                // Clic sur la ligne → sélectionne ce vélo
                onClick={() => onSelect(v)}
                style={{
                  cursor: "pointer",
                  borderBottom: "1px solid #ccc",
                  // Surligne la ligne du vélo sélectionné
                  backgroundColor:
                    veloSelectionne?.id === v.id ? "#e8f0fe" : "transparent",
                }}
              >
                <td style={{ padding: "0.4rem" }}>{v.id}</td>
                <td style={{ padding: "0.4rem" }}>
                  {v.NBS_VELO_TYPEVELO || "—"}
                </td>
                <td style={{ padding: "0.4rem" }}>
                  {v.NBS_VELO_MARQUE || "—"}
                </td>
                <td style={{ padding: "0.4rem" }}>
                  {v.NBS_VELO_COULEUR || "—"}
                </td>
                <td style={{ padding: "0.4rem" }}>{v.NBS_VELO_GENRE || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Message d'avertissement si la liste dépasse la limite */}
      {resultats.length > MAX_ITEMS && (
        <p style={{ color: "#999", fontSize: "0.8rem", marginTop: "0.5rem" }}>
          Affichage limité aux {MAX_ITEMS} premiers résultats.
        </p>
      )}
    </div>
  );
}

export default VeloList;
