// src/components/Footer.jsx
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-left">
          <p className="site-footer-logo">LS Original</p>
          <p className="site-footer-line">
            Serveur GTA V RP sérieux, axé cohérence, immersion et long terme.
          </p>
        </div>

        <div className="site-footer-center">
          <nav className="site-footer-links">
            <Link to="/whitelist">Whitelist</Link>
            <Link to="/reglement">Règlement</Link>
            <a
              href="https://discord.gg/TON-LIEN-DISCORD"
              target="_blank"
              rel="noreferrer"
            >
              Discord
            </a>
          </nav>
        </div>

        <div className="site-footer-right">
          <p className="site-footer-small">
            © {new Date().getFullYear()} LS Original.  
            Bienvenue dans la vraie vie
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
