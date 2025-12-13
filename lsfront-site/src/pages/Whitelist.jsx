// src/pages/Whitelist.jsx
import React from "react";
import { useDiscordAuth } from "../hooks/useDiscordAuth";

function Whitelist() {
  const { loading, user, error } = useDiscordAuth();

  const API_BASE = "http://localhost:3001"; // à adapter si besoin
  const DISCORD_INVITE = "https://discord.gg/TON_INVITE"; // remplace par ton lien

  const handleDiscordLogin = () => {
    window.location.href = `${API_BASE}/api/auth/discord`;
  };

  console.log("[Whitelist] loading:", loading, "user:", user, "error:", error);

  // 0) ERREUR APPEL API
  if (!loading && error && !user) {
    return (
      <div className="page-container reglement-page wl-page">
        <h1>Whitelist LS Original</h1>
        <p style={{ color: "#ffb3c6" }}>
          Une erreur est survenue lors de la vérification de ta connexion Discord.
        </p>
        <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
          Détail technique : {error}
        </p>
        <button
          type="button"
          className="wl-btn wl-btn-primary"
          onClick={handleDiscordLogin}
        >
          Réessayer de se connecter avec Discord
        </button>
      </div>
    );
  }

  // 1) EN COURS DE CHARGEMENT
  if (loading) {
    return (
      <div className="page-container reglement-page wl-page">
        <p>Chargement de ta session Discord...</p>
      </div>
    );
  }

  // 2) PAS CONNECTÉ DU TOUT
  if (!user) {
    return (
      <div className="page-container reglement-page wl-page">
        <header className="wl-header">
          <h1>Whitelist LS Original</h1>
          <p>
            Avant de pouvoir passer la whitelist, tu dois :
          </p>
          <ul>
            <li>Être connecté avec ton compte <strong>Discord</strong> ;</li>
            <li>Rejoindre notre serveur Discord officiel.</li>
          </ul>
        </header>

        <section className="wl-card">
          <h2>Étape 1 — Rejoindre le Discord</h2>
          <p>
            Rejoins le serveur Discord de <strong>LS Original</strong> pour avoir
            accès aux infos, annonces et au support.
          </p>
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className="wl-btn wl-btn-secondary"
          >
            Rejoindre le serveur Discord
          </a>
        </section>

        <section className="wl-card">
          <h2>Étape 2 — Se connecter avec Discord</h2>
          <p>
            Connecte-toi avec Discord pour lier ton compte au site, ensuite tu
            pourras remplir ta whitelist.
          </p>
          <button
            type="button"
            className="wl-btn wl-btn-primary"
            onClick={handleDiscordLogin}
          >
            Se connecter avec Discord
          </button>

          <p className="wl-note">
            Après la connexion, tu seras renvoyé ici sur la page Whitelist.
          </p>
        </section>
      </div>
    );
  }

  // 3) CONNECTÉ MAIS PAS DANS LA GUILDE (si ton back renvoie is_in_guild)
  const isInGuild = user?.is_in_guild ?? false;
  const isWhitelisted = user?.is_whitelisted ?? false;

  if (!isInGuild) {
    return (
      <div className="page-container reglement-page wl-page">
        <header className="wl-header">
          <h1>Whitelist LS Original</h1>
          <p>
            Tu es connecté avec Discord, mais tu n&apos;as pas encore rejoint
            notre serveur Discord.
          </p>
        </header>

        <section className="wl-card">
          <h2>Rejoindre le Discord obligatoire</h2>
          <p>
            Pour passer la whitelist, tu dois être présent sur le Discord
            officiel de <strong>LS Original</strong>.
          </p>
          <ul>
            <li>Accès aux annonces, règlement et infos serveur ;</li>
            <li>Support en cas de problème ;</li>
            <li>Suivi de ta demande de whitelist.</li>
          </ul>

          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className="wl-btn wl-btn-primary"
          >
            Rejoindre le serveur Discord
          </a>

          <p className="wl-note">
            Une fois que tu auras rejoint, actualise cette page pour continuer.
          </p>
        </section>
      </div>
    );
  }

  // 4) CONNECTÉ + DANS LA GUILDE + DÉJÀ WL
  if (isWhitelisted) {
    return (
      <div className="page-container reglement-page wl-page">
        <header className="wl-header">
          <h1>Whitelist LS Original</h1>
        </header>

        <section className="wl-card">
          <h2>Tu es déjà whitelist ✅</h2>
          <p>
            Connecté en tant que{" "}
            <strong>
              {user.username}
              {user.discriminator ? `#${user.discriminator}` : ""}
            </strong>
            .
          </p>
          <p>Tu peux te connecter en jeu et profiter du serveur.</p>
        </section>
      </div>
    );
  }

  // 5) CONNECTÉ + DANS LA GUILDE + PAS WL → FORMULAIRE
  return (
    <div className="page-container reglement-page wl-page">
      <header className="wl-header">
        <h1>Demande de Whitelist</h1>
        <p>
          Connecté en tant que{" "}
          <strong>
            {user.username}
            {user.discriminator ? `#${user.discriminator}` : ""}
          </strong>
          .
        </p>
      </header>

      <section className="wl-card">
        <h2>Questionnaire Whitelist</h2>
        <p>
          Merci de répondre avec sérieux. Tes réponses permettront au staff de
          valider ou non ton accès au serveur.
        </p>

        {/* TODO : ton vrai formulaire WL ici */}
        <p style={{ marginTop: "1rem", opacity: 0.8 }}>
          (Formulaire WL à intégrer ici)
        </p>
      </section>
    </div>
  );
}

export default Whitelist;
