// src/hooks/useDiscordAuth.js
import { useEffect, useState } from "react";
import axios from "axios";

export function useDiscordAuth() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    setLoading(true);
    setError(null);

    axios
      .get("http://localhost:3001/api/me", {
        withCredentials: true,
      })
      .then((res) => {
        if (!mounted) return;

        console.log("[/api/me] response:", res.data);

        if (res.data && res.data.loggedIn && res.data.user) {
          setUser(res.data.user);
        } else {
          setUser(null);
        }
      })
      .catch((err) => {
        if (!mounted) return;
        console.error("[/api/me] error:", err);
        setUser(null);
        setError(err?.response?.statusText || err.message || "Erreur inconnue");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { loading, user, error };
}
