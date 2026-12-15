import type { Velo } from "./mainDetailVelo";
import Select from "../Select";

interface VeloDetailProps {
  velo: Velo | null;
}

// Liste des champs : [libellé affiché, clé du type Velo]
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
  { label: "Plaque_Imatriculation", key: "Plaque_Imatriculation" },
];

// ── Sous-composant 1 : un <Select> par valeur ("Noir;Rouge" → 2 Select) ──
function ChampSelect({
  champKey,
  valeur,
}: {
  champKey: keyof Velo;
  valeur: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      {String(valeur)
        .split(";")
        .map((m) => m.trim())
        .map((v, i) => (
          <Select key={`${champKey}-${i}`} DB={champKey} INI={v} />
        ))}
    </div>
  );
}

// ── Sous-composant 2 : le champ texte éditable (plaque) ──
function ChampTexte({ veloId, valeur }: { veloId: number; valeur: string }) {
  return (
    <input
      type="text"
      key={veloId} // force le refresh quand on change de vélo
      defaultValue={valeur}
      placeholder="Plaque d'immatriculation"
      style={{ padding: "0.4rem", width: "100%", boxSizing: "border-box" }}
    />
  );
}

// ── Sous-composant 3 : décide QUEL rendu afficher selon le champ ──
function ContenuChamp({
  champ,
  velo,
}: {
  champ: { key: keyof Velo };
  velo: Velo;
}) {
  const valeur = String(velo[champ.key]);

  if (champ.key === "Plaque_Imatriculation") {
    return <ChampTexte veloId={velo.id} valeur={valeur} />;
  }
  if (champ.key === "NBS_VELO") {
    return <>{valeur || <em style={{ color: "#999" }}>—</em>}</>;
  }
  return <ChampSelect champKey={champ.key} valeur={valeur} />;
}

// ── Sous-composant 4 : une cellule <td> (libellé + contenu) ──
function Cellule({
  champ,
  velo,
}: {
  champ: { label: string; key: keyof Velo };
  velo: Velo;
}) {
  return (
    <td
      style={{
        border: "1px solid #ccc",
        padding: "0.75rem 1rem",
        verticalAlign: "top",
      }}
    >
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
      <ContenuChamp champ={champ} velo={velo} />
    </td>
  );
}

// ── Composant principal : ne fait plus que la structure du tableau ──
function VeloDetail({ velo }: VeloDetailProps) {
  if (!velo) {
    return (
      <p style={{ color: "#999", marginTop: "1rem" }}>
        Sélectionnez un vélo dans la liste pour afficher le détail.
      </p>
    );
  }

  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        border: "1px solid #ccc",
        fontSize: "0.9375rem",
      }}
    >
      <tbody>
        {[0, 1, 2, 3, 4].map((row) => (
          <tr key={row}>
            {[0, 1, 2].map((col) => (
              <Cellule key={col} champ={CHAMPS[row * 3 + col]} velo={velo} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default VeloDetail;
