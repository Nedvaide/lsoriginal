// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";
import logo from "../assets/lslogo.png";


const navLinkClass = ({ isActive }) =>
  "nav-pill" + (isActive ? " nav-pill-active" : "");

function Navbar() {
  return (
    <header className="nav-shell">
      <nav className="nav-glass">
        <div className="nav-left">
          <img src={logo} alt="LS Original" className="nav-logo" />
          <div className="nav-brand">
            <span className="nav-brand-main">LS Original</span>
            <span className="nav-brand-sub">Serious GTA RP</span>
          </div>
        </div>

        <div className="nav-right">
          <NavLink to="/whitelist" className={navLinkClass}>
            Whitelist
          </NavLink>

          <NavLink to="/reglement" className={navLinkClass}>
            Règlement
          </NavLink>

          <a
            href="https://discord.gg/TON-LIEN-DISCORD"
            target="_blank"
            rel="noreferrer"
            className="nav-pill nav-discord"
          >
            Discord
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
