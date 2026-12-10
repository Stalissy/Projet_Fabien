import DetailVelo from "./DetaiVelo/mainDetailVelo";
import "./App.css";

// Composant racine : teste la connexion au backend puis affiche le détail vélo
function App() {
  // Au montage, teste la connexion au backend via /api/hello
  //  useEffect(() => {
  //    fetch("/api/hello")
  //      .then((r) => r.text())
  //      .then(setMessage);
  //  }, []);

  return (
    <>
      {/* Affichage du vélo avec barre de recherche */}
      <DetailVelo />
    </>
  );
}

export default App;
