import type { Velo } from "./mainDetailVelo";
import Select from "../Select";

// Props attendues par le composant : le vélo sélectionné (ou null si aucun)
interface VeloDetailProps {
  velo: Velo | null;
}

// Liste des champs à afficher dans le tableau : [libellé affiché, clé du type Velo]
// L'ordre définit la disposition dans la grille 5 × 3
const CHAMPS: { label: string; key: keyof Velo }[] = [
  { label: "N° Vélo", key: "NBS_VELO" },
  { label: "Couleur", key: "NBS_VELO_COULEUR" },
  { label: "Distinction", key: "NBS_VELO_DISTINCTION" },
  { label: "Fourche", key: "NBS_VELO_FOURCHE" },
  { label: "Frein", key: "NBS_VELO_FREIN" },
  { label: "Genre", key: "NBS_VELO_GENRE" },
  { label: "Marque", key: "NBS_VELO_MARQUE" },
  { label: "Modèle", key: "NBS_VELO_MODELE" },
  { label: "Pedalier", key: "NBS_VELO_PEDALIER" },
  { label: "Pignon", key: "NBS_VELO_PIGNON" },
  { label: "Pneu", key: "NBS_VELO_PNEU" },
  { label: "Taille de la Roue", key: "NBS_VELO_TAILLEROUE" },
  { label: "Type", key: "NBS_VELO_TYPE" },
  { label: "Type du Vélo", key: "NBS_VELO_TYPEVELO" },
  { label: "Photo", key: "photo" },
];

// Détail d'un vélo : tableau 5 lignes × 3 colonnes (15 champs)
function VeloDetail({ velo }: VeloDetailProps) {
  // Si aucun vélo sélectionné, on affiche un message d'attente
  if (!velo) {
    return (
      <p style={{ color: "#999", marginTop: "1rem" }}>
        Sélectionnez un vélo dans la liste pour afficher le détail.
      </p>
    );
  }

  return (
    // Tableau principal : largeur totale, bordures fusionnées
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        border: "1px solid #ccc",
        fontSize: "0.9375rem",
      }}
    >
      <tbody>
        {/* 5 lignes (0 à 4) */}
        {[0, 1, 2, 3, 4].map((row) => (
          <tr key={row}>
            {/* 3 colonnes par ligne (0 à 2) */}
            {[0, 1, 2].map((col) => {
              // On calcule l'index du champ : ligne × 3 + colonne
              const champ = CHAMPS[row * 3 + col];
              return (
                <td
                  key={col}
                  style={{
                    border: "1px solid #ccc",
                    padding: "0.75rem 1rem",
                    verticalAlign: "top",
                  }}
                >
                  {/* Libellé du champ (en majuscules, au-dessus de la valeur) */}
                  <strong
                    style={{
                      display: "block",
                      marginBottom: "0.25rem",
                      color: "#333",
                      fontSize: "0.875rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.03125rem",
                    }}
                  >
                    {champ.label}
                  </strong>

                  {/* Rendu de la valeur selon le type de champ */}
                  {champ.key === "photo" ? (
                    // CAS 1 — Photo : affiche l'image ou "Aucune photo" si vide
                    velo.photo ? (
                      <img
                        src={velo.photo}
                        alt={champ.label}
                        style={{
                          maxWidth: "100%",
                          maxHeight: "10rem",
                          objectFit: "cover",
                          borderRadius: "0.25rem",
                        }}
                      />
                    ) : (
                      <em style={{ color: "#999" }}>Aucune photo</em>
                    )
                  ) : champ.key === "NBS_VELO" ? (
                    // CAS 2 — N° Vélo : texte simple, non éditable (identifiant)
                    velo[champ.key] || <em style={{ color: "#999" }}>—</em>
                  ) : champ.key === "NBS_VELO_COULEUR" ||
                    champ.key === "NBS_VELO_DISTINCTION" ? (
                    // CAS 3 — Couleur : un <Select> par valeur
                    // ("Noir;Rouge" → 2 menus déroulants empilés)
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      {String(velo[champ.key])
                        .split(";") // éclate "Noir;Rouge" → ["Noir", "Rouge"]
                        .map((m) => m.trim()) // retire les espaces autour
                        .map((valeur, index) => (
                          // Un Select par couleur, pré-sélectionné sur sa valeur
                          <Select
                            key={`${champ.key}-${index}`} // clé unique par select
                            DB={champ.key} // endpoint de la table couleur
                            INI={valeur} // valeur sélectionnée par défaut
                          />
                        ))}
                    </div>
                  ) : (
                    // CAS 4 — Tous les autres champs : un seul <Select>
                    // (une valeur = un menu déroulant)

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.25rem",
                      }}
                    >
                      {String(velo[champ.key])
                        .split(";") // éclate "Noir;Rouge" → ["Noir", "Rouge"]
                        .map((m) => m.trim()) // retire les espaces autour
                        .map((valeur, index) => (
                          // Un Select par couleur, pré-sélectionné sur sa valeur
                          <Select
                            key={`${champ.key}-${index}`} // clé unique par select
                            DB={champ.key} // endpoint de la table couleur
                            INI={valeur} // valeur sélectionnée par défaut
                          />
                        ))}
                    </div>

                    //<Select DB={champ.key} INI={String(velo[champ.key])} />
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default VeloDetail;
