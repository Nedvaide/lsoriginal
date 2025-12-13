// script/connect.js
const express = require("express");
const session = require("express-session");
const cors = require("cors");
const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ⚠️ Mets ici l'URL de ton front
// Vite : http://localhost:5173
// CRA : http://localhost:3000
const FRONT_ORIGIN = process.env.FRONT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: FRONT_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "change_moi",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // true en prod HTTPS
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

// ---------- ROUTE TEST POUR VOIR SI LE SERVEUR TOURNE ----------
app.get("/", (req, res) => {
  res.send("LS Original API OK");
});

// ---------- ROUTES AUTH DISCORD ----------

// 1) Redirection vers Discord
app.get("/api/auth/discord", (req, res) => {
  const redirectUri = process.env.DISCORD_REDIRECT_URI;
  const clientId = process.env.DISCORD_CLIENT_ID;

  if (!redirectUri || !clientId) {
    console.error("DISCORD_REDIRECT_URI ou DISCORD_CLIENT_ID manquant dans .env");
    return res.status(500).send("Discord OAuth mal configuré");
  }

  const authorizeUrl = new URL("https://discord.com/api/oauth2/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "identify email");

  res.redirect(authorizeUrl.toString());
});

// 2) Callback Discord
app.get("/api/auth/discord/callback", async (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).send("No code provided");

  try {
    // échange code -> token
    const tokenResponse = await axios.post(
      "https://discord.com/api/oauth2/token",
      new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID,
        client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.DISCORD_REDIRECT_URI,
        scope: "identify email",
      }).toString(),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    // récupérer user
    const userResponse = await axios.get("https://discord.com/api/users/@me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const discordUser = userResponse.data;

    // stocker dans la session
    req.session.user = {
      id: discordUser.id,
      username: discordUser.username,
      discriminator: discordUser.discriminator,
      avatar: discordUser.avatar,
      email: discordUser.email,
      // plus tard tu pourras ajouter is_whitelisted, is_in_guild, etc.
    };

    console.log("Utilisateur connecté via Discord:", req.session.user);

    // retour au front sur /whitelist
    const frontUrl = process.env.BASE_FRONTEND_URL || FRONT_ORIGIN;
    res.redirect(`${frontUrl}/whitelist`);
  } catch (err) {
    console.error("Erreur callback Discord:", err.response?.data || err.message);
    const frontUrl = process.env.BASE_FRONTEND_URL || FRONT_ORIGIN;
    res.redirect(`${frontUrl}/login-error`);
  }
});

// 3) /api/me pour le front
app.get("/api/me", (req, res) => {
  if (!req.session.user) {
    return res.status(200).json({ loggedIn: false });
  }

  return res.json({
    loggedIn: true,
    user: req.session.user,
  });
});

// 4) logout
app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`LS Original API running on http://localhost:${PORT}`);
  console.log(`CORS origin autorisé : ${FRONT_ORIGIN}`);
});
