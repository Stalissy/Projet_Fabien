import { useState } from "react";
// Import des sous-composants : barre de recherche, liste de résultats, détail
import SearchBar from "./SearchBar";
import VeloList from "./VeloList";
import VeloDetail from "./VeloDetail";

// Type partagé entre les composants : structure d'un vélo
// (les clés correspondent aux colonnes de la table NBS_VELO)
export type Velo = {
  id: number; // identifiant numérique (clé primaire)
  NBS_VELO: string; // n° de vélo (affiché)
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
  photo: string;
};

// Mapping : colonnes DB (camelCase renvoyées par l'API) → clés du type Velo
// Le ?? "" évite les undefined si une colonne est absente du JSON
function mapper(v: any): Velo {
  return {
    id: v.id,
    NBS_VELO: String(v.id), // l'ID numérique devient le n° de vélo (string)
    NBS_VELO_COULEUR: v.couleur ?? "",
    NBS_VELO_DISTINCTION: v.distinction ?? "",
    NBS_VELO_FOURCHE: v.fourche ?? "",
    NBS_VELO_FREIN: v.frein ?? "",
    NBS_VELO_GENRE: v.genre ?? "",
    NBS_VELO_MARQUE: v.marque ?? "",
    NBS_VELO_MODELE: v.modele ?? "",
    NBS_VELO_PEDALIER: v.pedalier ?? "",
    NBS_VELO_PIGNON: v.pignon ?? "",
    NBS_VELO_PNEU: v.pneuAvant ?? "", // la colonne "pneu" vient de PneuAvant
    NBS_VELO_TAILLEROUE: v.tailleRoue ?? "",
    NBS_VELO_TYPE: v.type ?? "",
    NBS_VELO_TYPEVELO: v.typeVelo ?? "",
    photo: v.photo ?? "",
  };
}

// Composant principal : barre de recherche + layout liste (30%) / détail (70%)
function DetailVelo() {
  // Liste des vélos renvoyés par la recherche
  const [resultats, setResultats] = useState<Velo[]>([]);
  // Vélo actuellement sélectionné (affiché dans le détail)
  const [veloSelectionne, setVeloSelectionne] = useState<Velo | null>(null);

  // Valeurs saisies dans chaque champ de recherche
  const [id, setId] = useState("");
  const [marque, setMarque] = useState("");
  const [couleur, setCouleur] = useState("");
  const [modele, setModele] = useState("");
  const [genre, setGenre] = useState("");

  // Message d'erreur affiché en rouge
  const [erreur, setErreur] = useState("");

  // Lance la recherche selon les critères saisis
  const chercher = () => {
    setErreur(""); // on efface toute erreur précédente

    // CAS 1 — Recherche par ID (prioritaire si le champ ID est rempli)
    if (id !== "") {
      const num = parseInt(id, 10); // conversion texte → nombre
      if (isNaN(num)) {
        setErreur("ID invalide"); // texte non numérique
        return;
      }
      // Un seul vélo : l'API renvoie un objet (pas une liste)
      fetch(`/api/NBS_VELO/${num}`)
        .then((r) => {
          if (!r.ok) throw new Error("Erreur serveur");
          return r.json();
        })
        .then((v: any) => {
          if (!v) {
            setErreur("Vélo introuvable"); // l'ID n'existe pas
            return;
          }
          const mapped = mapper(v);
          setResultats([mapped]); // liste d'un seul élément
          setVeloSelectionne(mapped);
        })
        .catch(() => setErreur("Impossible de contacter le serveur"));
      return; // on sort, pas de recherche par critères
    }

    // CAS 2 — Recherche par critères combinés (marque, couleur, modèle, genre)
    const params = new URLSearchParams();
    if (marque) params.append("marque", marque); // on n'ajoute que les champs non vides
    if (couleur) params.append("couleur", couleur);
    if (modele) params.append("modele", modele);
    if (genre) params.append("genre", genre);

    // Aucun critère saisi → on ne cherche pas
    if (params.toString() === "") {
      setErreur("Saisissez au moins un critère de recherche");
      return;
    }

    // L'API renvoie une liste de vélos correspondant à TOUS les critères (AND)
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
        const mapped = liste.map(mapper); // on convertit chaque ligne
        setResultats(mapped);
        setVeloSelectionne(mapped[0]); // on sélectionne le premier résultat
      })
      .catch(() => setErreur("Impossible de contacter le serveur"));
  };

  return (
    <div style={{ padding: "1.5rem", maxWidth: "100vw", margin: "0 auto" }}>
      {/* Titre de la page */}
      <h2
        style={{
          marginBottom: "1.25rem",
          fontSize: "1.5rem",
          color: "#1a1a2e",
        }}
      >
        Détail Vélo
      </h2>

      {/* Barres de recherche (une par critère) + bouton unique */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        <SearchBar type="id" value={id} onChange={setId} onEnter={chercher} />
        <SearchBar
          type="marque"
          value={marque}
          onChange={setMarque}
          onEnter={chercher}
        />
        <SearchBar
          type="couleur"
          value={couleur}
          onChange={setCouleur}
          onEnter={chercher}
        />
        <SearchBar
          type="modele"
          value={modele}
          onChange={setModele}
          onEnter={chercher}
        />
        <SearchBar
          type="genre"
          value={genre}
          onChange={setGenre}
          onEnter={chercher}
        />
        {/* Bouton unique : lance la recherche (Entrée dans un champ fait pareil) */}
        <div>
          <button onClick={chercher} style={{ padding: "0.5rem 1.5rem" }}>
            Chercher
          </button>
        </div>
      </div>

      {/* Message d'erreur (affiché seulement s'il y en a une) */}
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}

      {/* Layout : liste 30% à gauche, détail 70% à droite */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        {/* Liste des résultats ; onSelect met à jour le vélo sélectionné */}
        <VeloList
          resultats={resultats}
          veloSelectionne={veloSelectionne}
          onSelect={setVeloSelectionne}
        />
        {/* Détail du vélo sélectionné */}
        <div style={{ width: "70%" }}>
          <VeloDetail velo={veloSelectionne} />
        </div>
      </div>
    </div>
  );
}

export default DetailVelo;
