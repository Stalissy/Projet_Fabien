import { useState } from "react";
import SearchBar from "./SearchBar";
import VeloList from "./VeloList";
import VeloDetail from "./VeloDetail";

// ── Source unique de vérité : clé Velo → nom de colonne API ──
const COLONNES = {
  NBS_VELO_COULEUR: "couleur",
  NBS_VELO_DISTINCTION: "distinction",
  NBS_VELO_FOURCHE: "fourche",
  NBS_VELO_FREIN: "frein",
  NBS_VELO_GENRE: "genre",
  NBS_VELO_MARQUE: "marque",
  NBS_VELO_MODELE: "modele",
  NBS_VELO_PEDALIER: "pedalier",
  NBS_VELO_PIGNON: "pignon",
  NBS_VELO_PNEU: "pneuAvant",
  NBS_VELO_TAILLEROUE: "tailleRoue",
  NBS_VELO_TYPE: "type",
  NBS_VELO_TYPEVELO: "typeVelo",
  Plaque_Imatriculation: "idImmatriculation",
} as const;

// Type dérivé : id (number) + toutes les clés de COLONNES (string)
export type Velo = { id: number } & { [K in keyof typeof COLONNES]: string };

// Mapper généré : on parcourt la table au lieu de tout réécrire
function mapper(v: any): Velo {
  const base: Record<string, string> = { NBS_VELO: String(v.id) };
  for (const [cle, colonne] of Object.entries(COLONNES)) {
    base[cle] = v[colonne] ?? "";
  }
  return { id: v.id, ...base } as Velo;
}

// ── Hook : toute la logique de recherche ──
function useRechercheVelo() {
  const [resultats, setResultats] = useState<Velo[]>([]);
  const [veloSelectionne, setVeloSelectionne] = useState<Velo | null>(null);
  const [erreur, setErreur] = useState("");

  const [id, setId] = useState("");
  const [marque, setMarque] = useState("");
  const [couleur, setCouleur] = useState("");
  const [modele, setModele] = useState("");
  const [genre, setGenre] = useState("");
  const [imatriculation, setImatriculation] = useState("");
  const [filtreImmat, setFiltreImmat] = useState("tous"); // "tous" | "avec" | "sans"

  const chercherParId = (num: number) => {
    fetch(`/api/NBS_VELO/${num}`)
      .then((r) => {
        if (!r.ok) throw new Error("Erreur serveur");
        return r.json();
      })
      .then((v: any) => {
        if (!v) {
          setErreur("Vélo introuvable");
          return;
        }
        const mapped = mapper(v);
        setResultats([mapped]);
        setVeloSelectionne(mapped);
      })
      .catch(() => setErreur("Aucun vélo trouvé"));
  };

  const chercherParCriteres = () => {
    const params = new URLSearchParams();
    if (marque) params.append("marque", marque);
    if (couleur) params.append("couleur", couleur);
    if (modele) params.append("modele", modele);
    if (genre) params.append("genre", genre);
    if (imatriculation) params.append("imatriculation", imatriculation);
    if (filtreImmat !== "tous") params.append("immat", filtreImmat);

    if (params.toString() === "") {
      setErreur("Saisissez au moins un critère de recherche");
      return;
    }

    fetch(`/api/NBS_VELO/search?${params.toString()}`)
      .then((r) => {
        if (!r.ok) throw new Error("Erreur serveur");
        return r.json();
      })
      .then((liste: any[]) => {
        if (!liste || liste.length === 0) {
          setErreur("Aucun vélo trouvé");
          setResultats([]);
          setVeloSelectionne(null);
          return;
        }
        const mapped = liste.map(mapper);
        setResultats(mapped);
        setVeloSelectionne(mapped[0]);
      })
      .catch(() => setErreur("Impossible de contacter le serveur"));
  };

  const chercher = () => {
    setErreur("");
    if (id !== "") {
      const num = parseInt(id, 10);
      if (isNaN(num)) {
        setErreur("ID invalide");
        return;
      }
      chercherParId(num);
      return;
    }
    chercherParCriteres();
  };

  return {
    resultats,
    veloSelectionne,
    setVeloSelectionne,
    erreur,
    id,
    setId,
    marque,
    setMarque,
    couleur,
    setCouleur,
    modele,
    setModele,
    genre,
    setGenre,
    imatriculation,
    setImatriculation,
    chercher,
    filtreImmat,
    setFiltreImmat,
  };
}

// ── Composant principal ──
function DetailVelo() {
  const r = useRechercheVelo();

  // Liste des champs de recherche (évite de répéter 6 fois <SearchBar>)
  const champs = [
    { type: "id", value: r.id, onChange: r.setId },
    { type: "marque", value: r.marque, onChange: r.setMarque },
    { type: "couleur", value: r.couleur, onChange: r.setCouleur },
    { type: "modele", value: r.modele, onChange: r.setModele },
    { type: "genre", value: r.genre, onChange: r.setGenre },
    {
      type: "imatriculation",
      value: r.imatriculation,
      onChange: r.setImatriculation,
    },
  ] as const;

  return (
    <div style={{ padding: "1.5rem", maxWidth: "100vw", margin: "0 auto" }}>
      <h2
        style={{
          marginBottom: "1.25rem",
          fontSize: "1.5rem",
          color: "#1a1a2e",
        }}
      >
        Détail Vélo
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        {champs.map((c) => (
          <SearchBar
            key={c.type}
            type={c.type}
            value={c.value}
            onChange={c.onChange}
            onEnter={r.chercher}
          />
        ))}
        <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          Immatriculation :
          <select
            value={r.filtreImmat}
            onChange={(e) => r.setFiltreImmat(e.target.value)}
          >
            <option value="tous">Peu importe</option>
            <option value="avec">Avec</option>
            <option value="sans">Sans</option>
          </select>
        </label>
        <div>
          <button onClick={r.chercher} style={{ padding: "0.5rem 1.5rem" }}>
            Chercher
          </button>
        </div>
      </div>

      {r.erreur && <p style={{ color: "red" }}>{r.erreur}</p>}

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <VeloList
          resultats={r.resultats}
          veloSelectionne={r.veloSelectionne}
          onSelect={r.setVeloSelectionne}
        />
        <div style={{ width: "70%" }}>
          <VeloDetail velo={r.veloSelectionne} />
        </div>
      </div>
    </div>
  );
}

export default DetailVelo;
