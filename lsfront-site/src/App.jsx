// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Reglement from "./pages/Reglement.jsx";
import Whitelist from "./pages/Whitelist.jsx";

function Placeholder({ title }) {
  return (
    <div className="page-container">
      <h1>{title}</h1>
      <p>Contenu à venir pour {title}…</p>
    </div>
  );
}

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <Routes>
        {/* PAGE D'ACCUEIL */}
        <Route path="/" element={<Home />} />

        {/* LES 2 AUTRES PAGES */}
        <Route path="/whitelist" element={<Whitelist />} />
        <Route path="/reglement" element={<Reglement />} />

        {/* Si l’URL n’existe pas */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
