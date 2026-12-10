import { useEffect, useState } from "react";

/* Trouve la valeur d'une clé dont le nom finit par `suffixe` (insensible à la casse).
Exemple : findValue(item, "libelle") renvoie la valeur de "libelle",
"Libelle", "NBS_VELO_TYPElibelle", etc. */
function findValue(obj: any, suffixe: string): string {
  // On cherche la première clé dont le nom (en minuscules) finit par le suffixe
  const cle = Object.keys(obj).find((k) =>
    k.toLowerCase().endsWith(suffixe.toLowerCase()),
  );
  // On renvoie la valeur convertie en string, ou "" si aucune clé ne correspond
  return cle ? String(obj[cle]) : "";
}

// Composant Select générique : charge une liste depuis l'API et affiche un <select>.
// DB = nom de l'endpoint (et de la table), INI = valeur sélectionnée par défaut.
function Select({ DB, INI }: { DB: string; INI: string }) {
  // Valeur actuellement choisie (en minuscules pour la comparaison)
  const [valeur, setValeur] = useState(INI.toLowerCase());
  // Liste des options propres (dédupliquées, sans combinaisons "A;B")
  const [data, setData] = useState<{ id: string; libelle: string }[]>([]);

  // Resynchronise la valeur quand INI change (ex : changement de vélo sélectionné)
  useEffect(() => {
    setValeur(INI.toLowerCase());
  }, [INI]);

  // Charge les données depuis l'API quand DB change
  useEffect(() => {
    fetch(`/api/${DB}`)
      .then((r) => r.json())
      .then((liste: any[]) => {
        // Map qui sert à dédupliquer : clé = libellé en minuscules, valeur = libellé propre
        console.log("Réponse API:", liste);
        const vus = new Map<string, string>();

        // On parcourt chaque ligne renvoyée par l'API
        liste.forEach((item) => {
          // On récupère le libellé (clé détectée automatiquement),
          // on éclate les valeurs composées ("Noir;Rouge" → ["Noir", "Rouge"]),
          // on retire les espaces et on ignore les morceaux vides
          const morceaux = findValue(item, "libelle")
            .split(";")
            .map((m) => m.trim())
            .filter(Boolean);

          // Pour chaque morceau, on l'ajoute s'il n'a pas déjà été vu (en ignorant la casse)
          morceaux.forEach((m) => {
            const cle = m.toLowerCase();
            if (!vus.has(cle)) vus.set(cle, m); // on garde la 1re casse rencontrée
          });
        });

        // On transforme la Map en tableau d'options pour le <select>
        const propres = Array.from(vus.entries()).map(([cle, libelle]) => ({
          id: cle,
          libelle,
        }));
        setData(propres);
      });
  }, [DB]);

  return (
    // <select> contrôlé : sa valeur vient du state `valeur`
    <select value={valeur} onChange={(e) => setValeur(e.target.value)}>
      {/* Option vide par défaut */}
      <option value="">-- Inconnu --</option>

      {/* Une option par libellé propre ; value en minuscules pour matcher `valeur` */}
      {data.map((item) => (
        <option key={item.id} value={item.libelle.toLowerCase()}>
          {item.libelle}
        </option>
      ))}
    </select>
  );
}

export default Select;
