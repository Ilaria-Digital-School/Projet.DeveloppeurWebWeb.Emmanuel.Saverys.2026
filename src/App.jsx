import "./App.css";
import "./styles/style.css";
import Routes from "../src/Routes/Routes";
import Loader from "./component/loader";
import { useState, useEffect } from "react";

function App() {
  // État du chargement de l'application.
  const [loading, setLoading] = useState(true);
  //Permet d'exécuter une action après que React a affiché le composant.
  useEffect(() => {
    // Affiche le Loader pendant 2 secondes.
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  return <div>{loading ? <Loader /> : <Routes />}</div>;
}

export default App;