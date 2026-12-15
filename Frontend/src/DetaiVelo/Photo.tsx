// src/components/DossiersEtPhotosParVelo.tsx
import { useState, useEffect, useCallback } from "react";

// URL de base du backend Spring Boot (controller NBS_DOSSIERController, @RequestMapping("/api/velos"))
// src/api.ts
export const API_URL = "/api/velos";

// Helper : fetch + contrôle HTTP + parse JSON (élimine la répétition)
export async function getJson<T>(url: string): Promise<T> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Erreur HTTP ${r.status} (${url})`);
  return r.json();
}

// Ligne renvoyée par GET /api/velos/{id}/dossiers (projection NBS_DOSSIERDetailDTO)
interface DossierDetail {
  dosId: number;
}

// Dossier + ses fichiers-images renvoyés par GET /api/velos/{id}/photos (record DossierPhotos)
interface DossierPhotos {
  dosId: number;
  fichiers: string[];
}

// Construit l'URL d'une image (encodeURIComponent protège les caractères spéciaux du nom)
const urlImage = (dosId: number, fichier: string) =>
  `${API_URL}/photos/${dosId}/${encodeURIComponent(fichier)}`;

// ── Hook : toute la logique de chargement (états + fetch) ──
function useDossiersPhotos(idInitial: number) {
  const [veloId, setVeloId] = useState<number>(idInitial);
  const [inputId, setInputId] = useState<string>(String(idInitial));
  const [dossiers, setDossiers] = useState<number[]>([]);
  const [photos, setPhotos] = useState<DossierPhotos[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Charge dossiers ET photos en parallèle (Promise.all)
  const charger = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const [resDossiers, resPhotos] = await Promise.all([
        fetch(`${API_URL}/${id}/dossiers`),
        fetch(`${API_URL}/${id}/photos`),
      ]);
      if (!resDossiers.ok)
        throw new Error(`Erreur HTTP ${resDossiers.status} (dossiers)`);
      if (!resPhotos.ok)
        throw new Error(`Erreur HTTP ${resPhotos.status} (photos)`);

      const dataDossiers: DossierDetail[] = await resDossiers.json();
      const dataPhotos: DossierPhotos[] = await resPhotos.json();

      setDossiers(dataDossiers.map((d) => d.dosId));
      setPhotos(dataPhotos);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
      setDossiers([]);
      setPhotos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Au montage et à chaque changement de veloId → rechargement
  useEffect(() => {
    charger(veloId);
  }, [veloId, charger]);

  // Applique la saisie (convertie en nombre) comme nouveau veloId
  const handleSearch = () => {
    const parsed = parseInt(inputId, 10);
    if (!Number.isNaN(parsed)) setVeloId(parsed);
  };

  return {
    veloId,
    inputId,
    setInputId,
    dossiers,
    photos,
    loading,
    error,
    handleSearch,
  };
}

// ── Sous-composant : une ligne <li> = un dossier + ses photos ──
function LigneDossier({
  dosId,
  fichiers,
}: {
  dosId: number;
  fichiers: string[];
}) {
  return (
    <li>
      <strong>Dossier n° {dosId}</strong>
      {fichiers.length === 0 ? (
        <p>Aucune photo (02/03/04).</p>
      ) : (
        <div>
          {fichiers.map((f) => (
            <img
              key={f}
              src={urlImage(dosId, f)}
              alt={f}
              style={{ maxWidth: "200px", margin: 4 }}
            />
          ))}
        </div>
      )}
    </li>
  );
}

// ── Composant principal : assemblage (titre + barre de saisie + liste) ──
export default function DossiersEtPhotosParVelo() {
  const {
    veloId,
    inputId,
    setInputId,
    dossiers,
    photos,
    loading,
    error,
    handleSearch,
  } = useDossiersPhotos(175);

  // Map rapide dosId -> fichiers (évite un .find() par ligne)
  const fichiersParDossier = new Map(photos.map((p) => [p.dosId, p.fichiers]));

  return (
    <div>
      <h1>Vélo {veloId} — Dossiers & photos</h1>

      {/* Barre de saisie du n° de vélo */}
      <label>N° de vélo : </label>
      <input
        type="number"
        value={inputId}
        onChange={(e) => setInputId(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Chargement…" : "Charger"}
      </button>

      {error && <p>Erreur : {error}</p>}

      {!loading && !error && (
        <>
          <p>{dossiers.length} dossier(s)</p>
          {dossiers.length === 0 ? (
            <p>Aucun dossier pour ce vélo.</p>
          ) : (
            <ul>
              {dossiers.map((id) => (
                <LigneDossier
                  key={id}
                  dosId={id}
                  fichiers={fichiersParDossier.get(id) ?? []}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
