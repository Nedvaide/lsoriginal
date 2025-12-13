import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple route pour vérifier que l'API fonctionne
app.get("/api/status", (req, res) => {
  res.json({ ok: true, message: "API LS Original en ligne" });
});

// Exemple : route pour pré-candidature
app.post("/api/apply", (req, res) => {
  const { pseudo, age, experience, motivation } = req.body;

  if (!pseudo || !age || !motivation) {
    return res.status(400).json({ error: "Champs obligatoires manquants." });
  }

  // Ici tu pourrais :
  // - sauvegarder dans une BDD (MongoDB, etc.)
  // - ou envoyer sur un webhook Discord

  console.log("Nouvelle candidature :", { pseudo, age, experience, motivation });

  res.json({ ok: true, message: "Candidature envoyée, merci !" });
});

app.listen(PORT, () => {
  console.log(`LS Original API running on http://localhost:${PORT}`);
});
