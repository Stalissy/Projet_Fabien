import { useState } from "react";
import SearchBar from "./SearchBar";
import VeloList from "./VeloList";
import VeloDetail from "./VeloDetail";

// Type partagé entre les composants : structure d'un vélo
export type Velo = {
  id: number;
  NBS_VELO: string;
  NBS_VELO_COULEUR: string;
  NBS_VELO_DISTINCTION: string;
  NBS_VELO_FOURCHE: string;
  NBS_VELO_FREIN: string;
  NBS_VELO_GENRE: string;
  NBS_VELO_MARQUE: string;
  NBS_VELO_MODELE: string;
  NBS_VELO_PEDALIER: string;
  NBS_VELO_PIGNON: string;
  NBS_VELO_PNEU: string;
  NBS_VELO_TAILLEROUE: string;
  NBS_VELO_TYPE: string;
  NBS_VELO_TYPEVELO: string;
  Plaque_Imatriculation: string;
};

// Mapping : colonnes DB (camelCase API) → clés du type Velo
function mapper(v: any): Velo {
  return {
    id: v.id,
    NBS_VELO: String(v.id),
    NBS_VELO_COULEUR: v.couleur ?? "",
    NBS_VELO_DISTINCTION: v.distinction ?? "",
    NBS_VELO_FOURCHE: v.fourche ?? "",
    NBS_VELO_FREIN: v.frein ?? "",
    NBS_VELO_GENRE: v.genre ?? "",
    NBS_VELO_MARQUE: v.marque ?? "",
    NBS_VELO_MODELE: v.modele ?? "",
    NBS_VELO_PEDALIER: v.pedalier ?? "",
    NBS_VELO_PIGNON: v.pignon ?? "",
    NBS_VELO_PNEU: v.pneuAvant ?? "",
    NBS_VELO_TAILLEROUE: v.tailleRoue ?? "",
    NBS_VELO_TYPE: v.type ?? "",
    NBS_VELO_TYPEVELO: v.typeVelo ?? "",
    Plaque_Imatriculation: v.Plaque_Imatriculation ?? "",
  };
}

// ── Hook : toute la logique de recherche (états + fetch) ──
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

  // CAS 1 — par ID (l'API renvoie un objet)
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

  // CAS 2 — par critères combinés (l'API renvoie une liste)
  const chercherParCriteres = () => {
    const params = new URLSearchParams();
    if (marque) params.append("marque", marque);
    if (couleur) params.append("couleur", couleur);
    if (modele) params.append("modele", modele);
    if (genre) params.append("genre", genre);
    if (imatriculation) params.append("imatriculation", imatriculation);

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

  // Point d'entrée : ID prioritaire, sinon critères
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
  };
}

// ── Sous-composant : rendu des champs de recherche ──
function ZoneRecherche({ onChercher }: { onChercher: () => void }) {
  const r = useRechercheVelo();
  return null; // placeholder (voir composant principal)
}

// ── Composant principal : assemblage ──
function DetailVelo() {
  const r = useRechercheVelo();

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
        <SearchBar
          type="id"
          value={r.id}
          onChange={r.setId}
          onEnter={r.chercher}
        />
        <SearchBar
          type="marque"
          value={r.marque}
          onChange={r.setMarque}
          onEnter={r.chercher}
        />
        <SearchBar
          type="couleur"
          value={r.couleur}
          onChange={r.setCouleur}
          onEnter={r.chercher}
        />
        <SearchBar
          type="modele"
          value={r.modele}
          onChange={r.setModele}
          onEnter={r.chercher}
        />
        <SearchBar
          type="genre"
          value={r.genre}
          onChange={r.setGenre}
          onEnter={r.chercher}
        />
        {/* ✅ corrigé : setImatriculation */}
        <SearchBar
          type="imatriculation"
          value={r.imatriculation}
          onChange={r.setImatriculation}
          onEnter={r.chercher}
        />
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
