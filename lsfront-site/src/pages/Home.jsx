// src/pages/Home.jsx
import logo from "../assets/lslogo.png";
import heroBg from "../assets/bghome.jpg"; // image de fond (ville, skyline…)
import characterImg from "../assets/character.png"; // image création perso
import civilImg from "../assets/civile.jpg"; // image RP civil (scènes de vie)
import jobcenterBg from "../assets/jobc.jpeg"; // image Job Center
import illegalImg from "../assets/daill.png";
import profilsImg from "../assets/universo.jpg";
import img1 from "../assets/scene1.jpg";
import img2 from "../assets/scene2.jpg";
import img3 from "../assets/scene3.jpg";
import img4 from "../assets/scene4.jpg";
import img5 from "../assets/scene5.jpg";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="home">
      {/* HERO / MESSAGE DE BIENVENUE */}
      <section
        className="home-hero"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="home-overlay" />

        <div className="home-hero-inner">
          <img src={logo} alt="LS Original" className="home-logo-big" />

          <h1>Bienvenue sur LS Original</h1>

          <p>
            <strong>LS Original</strong> est un serveur GTA V RP francophone
            qui met en avant un RP posé, cohérent et immersif.
          </p>
          <p>
            L’univers s’inspire du réel&nbsp;: institutions, entreprises,
            quartiers et organisations illégales sont pensés pour rester
            crédibles dans la durée. Chaque personnage a sa place dans une
            ville qui ne tourne pas autour d’un seul joueur.
          </p>
          <p>
            On recherche des joueurs avec une approche <strong>mature</strong>{" "}
            du RP&nbsp;: des scènes travaillées, des histoires qui se
            construisent petit à petit, et des conséquences assumées.
          </p>

          <div className="home-buttons">
            <a href="/whitelist" className="home-btn primary">
              Whitelist
            </a>
            <a href="/reglement" className="home-btn ghost">
              Règlement
            </a>
            <a
              href="https://discord.gg/TON-LIEN-DISCORD"
              target="_blank"
              rel="noreferrer"
              className="home-btn discord"
            >
              Discord
            </a>
          </div>
        </div>
      </section>

      {/* SECTION : CRÉE TON PERSONNAGE */}
      <section className="home-section home-section--character">
        <div className="home-section-inner">
          <div className="home-section-image">
            <img src={characterImg} alt="Création de personnage RP" />
          </div>

          <div className="home-section-content">
            <h2>Pose ton personnage, on s’occupe du reste</h2>
            <p>
              Ici, ton perso n’est pas juste un nom et une tenue. On s’intéresse
              à qui il est, d’où il vient et ce qu’il veut faire à Los Santos.
            </p>
            <p>On prend en compte&nbsp;:</p>
            <ul>
              <li>
                son <strong>background</strong> (origine, famille, passé, ville
                d’avant) ;
              </li>
              <li>
                son <strong>caractère</strong> (qualités, défauts, petits
                travers) ;
              </li>
              <li>
                ses <strong>objectifs</strong> (ambitions, limites, dérives
                possibles) ;
              </li>
              <li>
                sa <strong>courbe d’évolution</strong> au fil des scènes et des
                décisions.
              </li>
            </ul>
            <p>
              L’idée, c’est que ton personnage ait une vraie logique et qu’il
              laisse une trace dans la ville, que ce soit en bien, en mal ou un
              peu des deux.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION : RP CIVIL */}
      <section className="home-section home-section--civil">
        <div className="home-section-inner">
          <div className="home-section-image home-section-image--reverse">
            <img src={civilImg} alt="Roleplay civil sur LS Original" />
          </div>

          <div className="home-section-content">
            <h2>Le RP civil, le cœur de la ville</h2>
            <p>
              Avant de parler gangs, organisations ou gros dossiers, tout
              commence par le <strong>RP civil</strong>. Ton quotidien, ton
              travail, tes voisins, les lieux que tu fréquentes, les galères
              comme les bonnes surprises.
            </p>
            <p>
              Le RP civil sur LS Original est pensé pour être&nbsp;:
            </p>
            <ul>
              <li>
                <strong>Vivant</strong>&nbsp;: métiers, quartiers, scènes
                sociales, soirées, business, petits arrangements… ;
              </li>
              <li>
                <strong>Cohérent</strong>&nbsp;: ton niveau de vie, tes revenus
                et tes dépenses doivent rester logiques RP ;
              </li>
              <li>
                <strong>Évolutif</strong>&nbsp;: une rencontre, un coup de
                chance ou une erreur peuvent changer la trajectoire de ton
                personnage.
              </li>
            </ul>
            <p>
              Que tu joues un employé tranquille, un patron, une figure de
              quartier ou quelqu’un de très discret, il y a de la place pour
              construire un vrai parcours civil sans forcer l’illégal.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION JOB CENTER */}
      <section
        className="jobcenter-hero"
        style={{
          backgroundImage: `url(${jobcenterBg})`,
        }}
      >
        <div className="jobcenter-overlay"></div>

        <div className="jobcenter-center">
          <h2>Le Job Center, point de départ des métiers légaux</h2>

          <p>
            Sur <strong>LS Original</strong>, obtenir un job légal ne se résume
            pas à cliquer sur un menu. Le <strong>Job Center</strong> sert de
            point d’entrée RP logique pour lancer ta vie professionnelle.
          </p>

          <p>
            C’est là que tu découvres les métiers disponibles, ce qu’ils
            impliquent vraiment, et le rôle qu’ils ont dans l’économie de la
            ville.
          </p>

          <p>
            Chaque job est pensé avec une logique RP&nbsp;: utilité, rythme,
            contraintes, possibilités d’évolution. Le travail n’est pas un
            bonus gratuit, c’est une partie intégrante de ton histoire.
          </p>

          <p>
            En passant par le Job Center, tout le monde sait d’où il vient,
            pourquoi il fait ce métier et comment ça s’inscrit dans le reste du
            serveur.
          </p>
        </div>
      </section>

      {/* SECTION ILLÉGAL */}
      <section className="illegal-section">
        <div className="illegal-image-wrapper">
          <img src={illegalImg} alt="Quartier illégal Los Santos" />
          <div className="illegal-image-overlay" />
        </div>

        <div className="illegal-content">
          <p className="illegal-kicker">Découvrir l’illégal</p>
          <h2 className="illegal-title">Un terrain de jeu tendu et surveillé</h2>

          <p className="illegal-intro">
            À Los Santos, tout ne se passe pas devant les caméras. Quand les
            commerces ferment et que les bureaux s’éteignent, une autre
            activité prend le relais.
          </p>

          <p className="illegal-intro">
            Sur <strong>LS Original</strong>, l’illégal ne tombe pas du ciel.
            On ne “crée” pas un gang en deux jours. Les groupes naissent petit,
            testent le terrain, se plantent parfois, montent en puissance
            quand ils le méritent… et encaissent les retours de bâton.
          </p>

          <div className="illegal-zones">
            <div>
              <h3>🟡 South Central</h3>
              <p>
                Zone historique des tensions de rue. Les sets y apparaissent,
                disparaissent, se répondent. La réputation se construit au
                fil des scènes, pas à coups de pseudo.
              </p>
            </div>

            <div>
              <h3>🔴 Westside</h3>
              <p>
                Quartiers très disputés, où plusieurs groupes cherchent à
                imposer leur présence. Les blocs changent de main, les tensions
                montent vite, et rien n’y reste stable longtemps.
              </p>
            </div>

            <div>
              <h3>🟠 Barrio del Este</h3>
              <p>
                Sud-est de la ville marqué par une forte présence latino.
                Identité, famille et territoire y comptent énormément. Les liens
                sont solides, et ceux qui trahissent ces codes le payent souvent
                très cher.
              </p>
            </div>
          </div>

          <div className="illegal-points">
            <h3>⚠️ Un illégal qui laisse des traces</h3>
            <ul>
              <li>Progression&nbsp;: Indé → Set → Gang → Organisation ;</li>
              <li>Surveillance, enquêtes, filatures, indics ;</li>
              <li>Dossiers qui ne disparaissent pas “par magie” ;</li>
              <li>Pression constante entre pouvoir, image et survie.</li>
            </ul>
          </div>

          <p className="illegal-conclusion">
            L’illégal est réservé aux joueurs capables de rester cohérents,
            patients et impliqués. Si tu veux un vrai parcours criminel RP,
            construit dans la durée, tu trouveras ta place. Si tu veux juste
            “tout casser”, ce ne sera pas l’endroit.
          </p>
        </div>
      </section>

      {/* SECTION PROFILS RECHERCHÉS */}
      <section className="profiles-section">
        <div className="profiles-inner">
          {/* IMAGE À GAUCHE */}
          <div className="profiles-image">
            <img src={profilsImg} alt="Profils recherchés LS Original" />
            <div className="profiles-image-overlay" />
          </div>

          {/* TEXTE À DROITE */}
          <div className="profiles-content">
            <p className="section-kicker">LES PROFILS RECHERCHÉS</p>
            <h2>À qui s’adresse LS Original&nbsp;?</h2>

            <p className="profiles-intro">
              <strong>LS Original</strong> n’est pas un serveur pour “tester
              vite fait le RP”. On vise des joueurs qui aiment vraiment
              incarner un personnage, et qui sont prêts à le porter sur la
              durée.
            </p>

            <div className="profiles-block">
              <h3>🎬 RP théâtral et immersif</h3>
              <p>On apprécie les joueurs qui&nbsp;:</p>
              <ul>
                <li>jouent avec la voix, le ton, les silences ;</li>
                <li>savent tenir une scène sans hurler en permanence ;</li>
                <li>installent une attitude, une présence, une tension ;</li>
                <li>voient chaque interaction comme une vraie scène RP.</li>
              </ul>
              <p className="profiles-note">
                Ici, on joue les scènes. On ne spamme pas les phrases.
              </p>
            </div>

            <div className="profiles-grid">
              <div className="profiles-block">
                <h3>🧠 RP construit et réfléchi</h3>
                <ul>
                  <li>personnages avec des failles et des contradictions ;</li>
                  <li>histoires qui prennent le temps d’exister ;</li>
                  <li>décisions qui ont un vrai poids ;</li>
                  <li>évolution logique au fil des situations.</li>
                </ul>
                <p className="profiles-note">
                  Ton personnage n’est pas une fiche. C’est quelqu’un qui
                  change avec ce qu’il vit.
                </p>
              </div>

              <div className="profiles-block">
                <h3>🎭 Personnalités RP assumées</h3>
                <ul>
                  <li>pas peur de perdre ou de se faire marcher dessus RP ;</li>
                  <li>prêts à assumer les conséquences de leurs actes ;</li>
                  <li>capables d’être dominants, paumés, brisés ou froids ;</li>
                  <li>acceptent de ne pas tout contrôler en permanence.</li>
                </ul>
                <p className="profiles-note">
                  Sur LS Original, personne ne tient tout le serveur dans sa
                  main.
                </p>
              </div>
            </div>

            <div className="profiles-bottom">
              <div className="profiles-block">
                <h3>⚠️ Un RP qui se mérite</h3>
                <p>
                  L’accès aux sphères sensibles (illégal, postes importants,
                  organisations) se fait via&nbsp;:
                </p>
                <ul>
                  <li>ta cohérence ;</li>
                  <li>ta régularité ;</li>
                  <li>ce que tu montres en scène ;</li>
                  <li>la reconnaissance RP des autres joueurs.</li>
                </ul>
                <p className="profiles-note">
                  Ici, rien n’est donné. Tout se voit, tout se gagne.
                </p>
              </div>

              <div className="profiles-block profiles-warning">
                <h3>🚫 LS Original n’est pas fait pour :</h3>
                <ul>
                  <li>le RP au pilote automatique ;</li>
                  <li>les parcours “optimisés” à tout prix ;</li>
                  <li>les personnages sans relief ni prise de risque ;</li>
                  <li>
                    ceux qui cherchent surtout la perf et les chiffres plutôt
                    que la narration.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERIE EN PRISME */}
      <section className="prism-gallery">
        <div className="prism-gallery-inner">
          <div className="prism-row">
            <div className="prism-card">
              <img src={img1} alt="Scène 1 LS Original" />
            </div>
            <div className="prism-card">
              <img src={img2} alt="Scène 2 LS Original" />
            </div>
            <div className="prism-card prism-card-center">
              <img src={img3} alt="Scène 3 LS Original" />
            </div>
            <div className="prism-card">
              <img src={img4} alt="Scène 4 LS Original" />
            </div>
            <div className="prism-card">
              <img src={img5} alt="Scène 5 LS Original" />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-final-cta">
        <div className="home-final-inner">
          <p className="home-final-kicker">Rejoins l’univers</p>
          <h2 className="home-final-title">Envie de tenter l’aventure&nbsp;?</h2>

          <p className="home-final-text">
            LS Original s’adresse à ceux qui veulent un RP construit, qui
            acceptent de prendre le temps, de se planter, de progresser et de
            laisser une vraie empreinte en ville.
          </p>

          <div className="home-final-points">
            <div>
              <h3>🎭 RP incarné</h3>
              <p>
                Tu joues un personnage avec des intentions, des limites, des
                ratés et des moments forts. Pas un compte secondaire pour
                “passer le temps”.
              </p>
            </div>
            <div>
              <h3>🧠 Progression logique</h3>
              <p>
                Civil, salarié, indépendant, impliqué dans des choses plus
                sombres ou non&nbsp;: tout suit ce que tu construis en RP.
              </p>
            </div>
            <div>
              <h3>🤝 Cadre stable</h3>
              <p>
                Des institutions tenues, une vision claire et un staff qui
                veille à la cohérence pour laisser les histoires se développer.
              </p>
            </div>
          </div>

          <div className="home-final-buttons">
            <Link to="/whitelist" className="home-final-btn primary">
              Faire ma demande whitelist
            </Link>
            <Link to="/reglement" className="home-final-btn ghost">
              Lire le règlement
            </Link>
            <a
              href="https://discord.gg/TON-LIEN-DISCORD"
              target="_blank"
              rel="noreferrer"
              className="home-final-btn discord"
            >
              Rejoindre le Discord
            </a>
          </div>
        </div>
      </section>
         <Footer />
    </div>
  );
}

export default Home;
