// src/pages/Reglement.jsx

const THEME_STEPS = [
  { id: "general", label: "Général & philosophie" },
  { id: "legal-services", label: "Légal & services publics" },
  { id: "ems-sante", label: "EMS & santé" },
  { id: "illegal", label: "Illégal" },
  { id: "mort-rp", label: "Mort RP" },
  { id: "immobilier", label: "Immobilier" },
  { id: "economie", label: "Entreprises & économie" },
];

function Reglement() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page-container reglement-page">
      {/* HEADER GLOBAL */}
      <header className="reglement-header">
        <p className="reglement-kicker">RÈGLEMENT OFFICIEL</p>
        <h1>Règlement — LS Original</h1>
        <p className="reglement-intro">
          En vous connectant au serveur <strong>LS Original</strong>, vous
          reconnaissez avoir pris connaissance de l’intégralité du règlement et
          vous engagez à le respecter. L’ignorance des règles, les
          interprétations personnelles ou le fameux{" "}
          <span>« ce n’est pas écrit »</span> ne seront jamais recevables.
        </p>
        <p className="reglement-intro">
          <strong>
            LS Original est un serveur GTA V RP FiveM sous whitelist, réservé
            aux joueurs de 18 ans et plus.
          </strong>{" "}
          Le RP y est sérieux, narratif, immersif&nbsp;: chaque action a un
          sens, chaque décision a un impact, chaque erreur peut avoir des
          conséquences durables.
        </p>
      </header>

      {/* BARRE CHRONOLOGIQUE / NAVIGATION PAR THÈMES */}
      <nav className="reglement-steps">
        <div className="reglement-steps-inner">
          {THEME_STEPS.map((step, index) => (
            <div className="reglement-step-wrapper" key={step.id}>
              <button
                type="button"
                className="reglement-step"
                onClick={() => handleScroll(step.id)}
              >
                <span className="reglement-step-number">
                  {index + 1}
                </span>
                <span className="reglement-step-label">
                  {step.label}
                </span>
              </button>
              {index < THEME_STEPS.length - 1 && (
                <span className="reglement-step-connector" />
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* ======================= 1. GÉNÉRAL & PHILOSOPHIE ======================= */}
      <section id="general" className="reglement-section">
        <h2>📘 Règlement général & philosophie RP</h2>

        <h3>🧾 Préambule</h3>
        <p>
          <strong>LS Original</strong> est un serveur GTA RP FiveM sous
          whitelist, orienté roleplay sérieux, narratif et immersif. Chaque
          action doit avoir un sens, chaque décision un impact, chaque erreur
          peut avoir des conséquences durables.
        </p>
        <p>
          <strong>Âge minimum&nbsp;:</strong> le serveur est strictement réservé
          aux joueurs de <strong>18 ans et plus</strong>. Toute tentative de
          contourner cette règle (mensonge, compte partagé, etc.) pourra
          entraîner une exclusion définitive.
        </p>
        <p>
          L’ignorance du règlement, les comparaisons avec d’autres serveurs ou
          les interprétations personnelles ne sont pas des excuses recevables.
        </p>

        <h3>🎭 Philosophie roleplay LS Original</h3>
        <ul className="reglement-list">
          <li>Un RP réfléchi, lent et construit&nbsp;;</li>
          <li>Une immersion constante dans le personnage&nbsp;;</li>
          <li>Des scènes crédibles, théâtrales et réalistes&nbsp;;</li>
          <li>
            Une progression basée sur le temps, l’expérience et les choix
            RP&nbsp;;
          </li>
          <li>L’acceptation de l’échec comme moteur narratif.</li>
        </ul>
        <p>
          Ici, le RP n’est pas une compétition, mais une{" "}
          <strong>histoire collective</strong>.
        </p>
        <p>Sont incompatibles avec LS Original&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>le Win RP ;</li>
          <li>le RP optimisé / mécanique ;</li>
          <li>le RP purement orienté gain ;</li>
          <li>la recherche constante de “bypass” ou d’avantages.</li>
        </ul>

        <h3>🤝 Comportement général</h3>
        <p>Tous les joueurs doivent adopter un comportement respectueux&nbsp;:</p>
        <ul className="reglement-list">
          <li>en jeu ;</li>
          <li>en ticket ;</li>
          <li>sur Discord ;</li>
          <li>envers les autres joueurs comme envers le staff.</li>
        </ul>
        <p>Sont strictement interdits&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>propos haineux, racistes, sexistes, homophobes ;</li>
          <li>menaces IRL ou insinuations personnelles ;</li>
          <li>harcèlement, pression HRP, provocations répétées ;</li>
          <li>arrogance ou manque de respect envers le staff.</li>
        </ul>
        <p>
          Un conflit RP ne justifie jamais un comportement HRP déplacé. En cas
          de problème, on ouvre un ticket, on ne règle rien hors RP.
        </p>

        <h3>🧠 Identité & immersion RP</h3>
        <p>
          <strong>Nom / prénom&nbsp;:</strong> votre identité RP doit être
          réaliste, crédible et cohérente avec l’univers.
        </p>
        <p>Sont interdits&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>jeux de mots et noms “troll” ;</li>
          <li>références à des célébrités réelles ou fictives ;</li>
          <li>références politiques, terroristes ou haineuses.</li>
        </ul>
        <p>
          Le HRP doit rester <strong>invisible</strong> en jeu. Aucun vocabulaire
          HRP (admin, bug, crash, vocal, script...) ne doit apparaître en
          scène. Toute rupture volontaire d’immersion est sanctionnable.
        </p>

        <h3>🧩 Notions RP fondamentales</h3>
        <ul className="reglement-list reglement-badlist">
          <li>
            <strong>Metagaming&nbsp;:</strong> utiliser une information obtenue
            hors RP (Discord, stream, amis, etc.).
          </li>
          <li>
            <strong>Powergaming&nbsp;:</strong> effectuer des actions
            irréalistes ou impossibles physiquement / logiquement.
          </li>
          <li>
            <strong>Win RP&nbsp;:</strong> agir uniquement pour “gagner” une
            situation, au détriment du RP.
          </li>
          <li>
            <strong>Fear RP / No Fear&nbsp;:</strong> votre personnage doit
            ressentir la peur lorsqu’une situation l’impose. Ignorer une menace
            crédible (arme, supériorité numérique, contexte dangereux) est du{" "}
            <strong>No Fear</strong>.
          </li>
          <li>
            <strong>Pain RP&nbsp;:</strong> votre personnage doit jouer la
            douleur, les blessures et les conséquences physiques ou
            psychologiques.
          </li>
        </ul>

        <h3>🎟️ Tickets & staff</h3>
        <p>Les tickets servent à&nbsp;:</p>
        <ul className="reglement-list">
          <li>signaler un problème ;</li>
          <li>demander une clarification ;</li>
          <li>déposer un dossier RP ;</li>
          <li>résoudre une situation litigieuse.</li>
        </ul>
        <p>Ils ne servent pas à&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>se plaindre émotionnellement ;</li>
          <li>régler un conflit personnel ;</li>
          <li>contester de manière agressive.</li>
        </ul>
        <p>
          Tout ticket doit être clair, structuré et respectueux. Le spam, les
          relances abusives ou le manque de respect peuvent entraîner des
          sanctions.
        </p>

        <h3>⚖️ Sanctions</h3>
        <p>
          LS Original applique des sanctions progressives ou immédiates selon la
          gravité des faits. Le staff peut&nbsp;:
        </p>
        <ul className="reglement-list">
          <li>refuser une action RP incohérente ;</li>
          <li>annuler une scène ;</li>
          <li>appliquer une sanction RP et/ou HRP ;</li>
          <li>refuser tout remboursement ;</li>
          <li>
            valider des conséquences lourdes (coma prolongé, perte RP, Mort RP).
          </li>
        </ul>
        <p>
          Les décisions sont prises dans l’intérêt du serveur, de l’immersion et
          de l’équité RP.
        </p>
      </section>

      {/* ======================= 2. LÉGAL & SERVICES PUBLICS ======================= */}
      <section id="legal-services" className="reglement-section">
        <h2>📕 Règlement — Légal & services publics</h2>

        <h3>🛡️ Principes généraux</h3>
        <p>
          Les services publics incarnent l’équilibre du serveur. Ils ne sont ni
          intouchables, ni invincibles, ni des PNJ. Ils doivent&nbsp;:
        </p>
        <ul className="reglement-list">
          <li>jouer un RP crédible ;</li>
          <li>respecter les procédures ;</li>
          <li>accepter l’échec ;</li>
          <li>favoriser la narration plutôt que la performance.</li>
        </ul>
        <p>
          Être légal n’immunise pas contre l’illégal&nbsp;: un service public
          reste un acteur RP soumis aux conséquences.
        </p>

        <h3>🚓 Police (LSPD / Sheriff / unités spéciales)</h3>

        <h4>🎯 Rôle & posture RP</h4>
        <p>Un policier représente&nbsp;:</p>
        <ul className="reglement-list">
          <li>l’autorité ;</li>
          <li>la loi ;</li>
          <li>l’ordre public.</li>
        </ul>
        <p>Il doit&nbsp;:</p>
        <ul className="reglement-list">
          <li>garder une attitude maîtrisée ;</li>
          <li>éviter la provocation gratuite ;</li>
          <li>agir de façon proportionnée ;</li>
          <li>privilégier l’enquête au réflexe répressif.</li>
        </ul>
        <p>
          Le <strong>copbait</strong> volontaire est interdit des deux côtés
          (civils comme policiers).
        </p>

        <h4>🔫 Interactions avec l’illégal</h4>
        <p>✅ Autorisé&nbsp;:</p>
        <ul className="reglement-list">
          <li>braquage possible si rencontre cohérente RP ;</li>
          <li>attaque possible dans un contexte crédible ;</li>
          <li>kidnapping possible si situation non provoquée volontairement ;</li>
          <li>prise d’otage possible en dernier recours.</li>
        </ul>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>guet-apens prémédité via appel LSPD ;</li>
          <li>faux appels destinés à piéger un service public ;</li>
          <li>provocation volontaire pour créer une poursuite.</li>
        </ul>
        <p>
          Si un policier est croisé naturellement, il devient un acteur RP comme
          un autre, pas un prétexte systématique à la confrontation.
        </p>

        <h4>🚨 Prise d’otage d’un policier</h4>
        <p>Autorisée uniquement si&nbsp;:</p>
        <ul className="reglement-list">
          <li>situation crédible et non abusive ;</li>
          <li>aucun autre plan RP viable ;</li>
          <li>déséquilibre clair en faveur des preneurs ;</li>
          <li>présence logique sur la scène.</li>
        </ul>
        <p>
          <strong>Rançon maximale par otage&nbsp;: 2 500 $.</strong>
        </p>
        <p>Certaines scènes excluent toute PO Police&nbsp;:</p>
        <ul className="reglement-list">
          <li>supérettes ;</li>
          <li>ATM ;</li>
          <li>Fleeca ;</li>
          <li>petits braquages quotidiens.</li>
        </ul>

        <h4>🚫 Interdictions spécifiques Police</h4>
        <ul className="reglement-list reglement-badlist">
          <li>copbait excessif des civils ;</li>
          <li>abus de fouille ;</li>
          <li>usage abusif de dispositifs lourds ;</li>
          <li>refus délibéré de négociation RP crédible ;</li>
          <li>exécution RP sans justification solide.</li>
        </ul>
        <p>Toute faute grave peut entraîner&nbsp;:</p>
        <ul className="reglement-list">
          <li>enquête interne ;</li>
          <li>radiation RP ;</li>
          <li>Mort RP dans des cas extrêmes.</li>
        </ul>

        <h3>🏛️ Justice & gouvernement</h3>

        <h4>Tribunaux & procédures</h4>
        <ul className="reglement-list">
          <li>décisions publiques ;</li>
          <li>dossiers RP complets ;</li>
          <li>preuves exploitables ;</li>
          <li>plaidoiries RP réelles.</li>
        </ul>
        <p>Un jugement peut mener à&nbsp;:</p>
        <ul className="reglement-list">
          <li>incarcération longue ;</li>
          <li>saisies ;</li>
          <li>radiations ;</li>
          <li>
            Mort RP judiciaire (cas extrême, validé et encadré par le staff).
          </li>
        </ul>

        <h4>Juges & avocats</h4>
        <ul className="reglement-list">
          <li>neutralité absolue ;</li>
          <li>aucun favoritisme ;</li>
          <li>RP procédural obligatoire.</li>
        </ul>
        <p>
          Toute corruption RP doit être lente, risquée et ouvrir sur de{" "}
          <strong>lourdes conséquences</strong>.
        </p>

        <h4>Gouvernement</h4>
        <p>Le gouvernement&nbsp;:</p>
        <ul className="reglement-list">
          <li>gère la stabilité du serveur ;</li>
          <li>supervise les institutions ;</li>
          <li>valide certains projets sensibles ;</li>
          <li>arbitre des situations majeures.</li>
        </ul>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>braquage direct sans scène majeure validée ;</li>
          <li>menaces gratuites ;</li>
          <li>pressions sans RP crédible.</li>
        </ul>
        <p>✅ Autorisé&nbsp;:</p>
        <ul className="reglement-list">
          <li>corruption extrême (rare, longue, risquée) ;</li>
          <li>intrigues politiques ;</li>
          <li>manipulations sur la durée.</li>
        </ul>

        <h3>⚖️ Procédures & conduite avec les services publics</h3>
        <h4>Déconnexion en scène</h4>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>quitter une scène avec un service public ;</li>
          <li>crash non signalé ;</li>
          <li>évasion HRP.</li>
        </ul>
        <p>✅ Obligatoire&nbsp;:</p>
        <ul className="reglement-list">
          <li>ticket sous 5 minutes ;</li>
          <li>preuve vidéo / capture si possible.</li>
        </ul>
        <p>
          <strong>Mass RP</strong>&nbsp;: même si aucun joueur n’est visible,
          hôpitaux, commissariats, tribunaux, bâtiments officiels sont
          considérés comme peuplés.
        </p>

        <h4>Zones safe & restrictions</h4>
        <p>Interdiction dans ces zones&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>braquage ;</li>
          <li>enlèvement ;</li>
          <li>vol ;</li>
          <li>agression ;</li>
          <li>camping volontaire.</li>
        </ul>
        <p>Zones concernées&nbsp;:</p>
        <ul className="reglement-list">
          <li>commissariats ;</li>
          <li>hôpitaux ;</li>
          <li>gouvernement / justice ;</li>
          <li>points de farm ;</li>
          <li>parkings centraux ;</li>
          <li>locations.</li>
        </ul>

        <h3>✅ Esprit général du légal</h3>
        <p>
          Le légal doit être respecté et craint, mais jamais abusif. Un bon RP
          légal :
        </p>
        <ul className="reglement-list">
          <li>crée de la tension ;</li>
          <li>nourrit l’illégal ;</li>
          <li>fait vivre la ville.</li>
        </ul>
      </section>

      {/* ======================= 3. EMS & SANTÉ ======================= */}
      <section id="ems-sante" className="reglement-section">
        <h2>📗 Règlement — EMS · santé · médecine</h2>

        <h3>🧠 Philosophie médicale</h3>
        <p>
          À LS Original, la médecine n’est pas cosmétique&nbsp;: les blessures
          comptent, les erreurs coûtent, soigner est une{" "}
          <strong>vraie responsabilité</strong>, pas une formalité.
        </p>
        <p>
          Les EMS ne sont pas des PNJ&nbsp;: leurs décisions ont un poids RP,
          leurs erreurs ont des conséquences, leurs compétences se méritent.
        </p>

        <h3>🚑 Rôle des EMS</h3>
        <ul className="reglement-list">
          <li>stabiliser les patients ;</li>
          <li>poser des diagnostics cohérents ;</li>
          <li>appliquer les protocoles ;</li>
          <li>assurer un suivi médical RP.</li>
        </ul>
        <p>
          Ils sont indépendants, mais soumis au droit, à l’éthique et au
          réalisme.
        </p>

        <h3>🩺 Diagnostics & blessures</h3>
        <p>Chaque blessure doit être&nbsp;:</p>
        <ul className="reglement-list">
          <li>analysée RP ;</li>
          <li>expliquée au patient ;</li>
          <li>traitée de façon cohérente.</li>
        </ul>
        <p>Blessures graves possibles&nbsp;:</p>
        <ul className="reglement-list">
          <li>hémorragies internes ;</li>
          <li>fractures ouvertes ;</li>
          <li>lésions neurologiques ;</li>
          <li>perforations d’organes.</li>
        </ul>
        <p>❌ Il est interdit de&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>minimiser une blessure grave ;</li>
          <li>forcer un RP médical irréaliste ;</li>
          <li>ignorer l’état du patient.</li>
        </ul>

        <h3>🧪 Médicaments & dépendances</h3>
        <p>
          Les médicaments ont des effets positifs mais aussi des effets
          secondaires, des risques à long terme. Une surconsommation peut
          entraîner&nbsp;:
        </p>
        <ul className="reglement-list">
          <li>dépendance RP ;</li>
          <li>troubles psychiques ;</li>
          <li>complications organiques.</li>
        </ul>
        <p>
          Refuser un traitement ou l’abandonner volontairement peut aggraver
          l’état du patient.
        </p>

        <h3>🧬 Chirurgie RP</h3>
        <p>La chirurgie est&nbsp;:</p>
        <ul className="reglement-list">
          <li>rare ;</li>
          <li>difficile ;</li>
          <li>à haut risque.</li>
        </ul>
        <p>Conditions&nbsp;:</p>
        <ul className="reglement-list">
          <li>chirurgien autorisé ;</li>
          <li>matériel adapté ;</li>
          <li>environnement médical cohérent ;</li>
          <li>RP technique complet.</li>
        </ul>
        <p>
          Chaque opération inclut un temps minimum, des phases critiques et une
          marge d’erreur.
        </p>
        <p>❌ En cas d’échec opératoire&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>coma prolongé ;</li>
          <li>séquelles permanentes ;</li>
          <li>Mort RP possible.</li>
        </ul>
        <p>
          La Mort RP médicale peut être reconnue sans dossier préalable si
          validée par un référent médical.
        </p>

        <h3>🧑‍⚕️ Accès au titre de chirurgien</h3>
        <p>Devenir chirurgien nécessite&nbsp;:</p>
        <ul className="reglement-list">
          <li>expérience EMS validée ;</li>
          <li>formation RP obligatoire ;</li>
          <li>examens techniques ;</li>
          <li>entretien psychologique RP ;</li>
          <li>validation par la direction hospitalière.</li>
        </ul>
        <p>
          Les formations sont payantes RP. Un échec peut bloquer l’accès
          temporairement.
        </p>

        <h3>🧠 État psychiatrique & suivi</h3>
        <p>Les EMS peuvent déclarer&nbsp;:</p>
        <ul className="reglement-list">
          <li>troubles post-traumatiques ;</li>
          <li>perte de lucidité ;</li>
          <li>hospitalisation forcée RP.</li>
        </ul>
        <p>
          Refuser un suivi psychiatrique RP peut entraîner une incapacité
          temporaire ou des décisions judiciaires.
        </p>

        <h3>⛔ Interdictions majeures (EMS)</h3>
        <ul className="reglement-list reglement-badlist">
          <li>soigner sans RP ;</li>
          <li>favoriser un groupe illégal ;</li>
          <li>mentir sur l’état médical ;</li>
          <li>ranimer abusivement ;</li>
          <li>contourner une Mort RP validée.</li>
        </ul>
        <p>Toute faute grave peut mener à&nbsp;:</p>
        <ul className="reglement-list">
          <li>radiation ;</li>
          <li>poursuites judiciaires ;</li>
          <li>Mort RP médicale.</li>
        </ul>

        <h3>✅ Droits du patient</h3>
        <p>Un patient a le droit&nbsp;:</p>
        <ul className="reglement-list">
          <li>d’être informé ;</li>
          <li>de refuser un soin (avec conséquences RP) ;</li>
          <li>de demander un autre médecin.</li>
        </ul>
        <p>
          Mais il ne peut pas nier la gravité de son état pour fuir les
          conséquences.
        </p>
      </section>

      {/* ======================= 4. ILLÉGAL ======================= */}
      <section id="illegal" className="reglement-section">
        <h2>📙 Règlement — Illégal</h2>

        <h3>🧠 Philosophie générale</h3>
        <p>
          L’illégal sur LS Original n’est{" "}
          <strong>ni rapide, ni gratuit, ni arcade</strong>. On ne “devient pas
          gang ou cartel” par un tag, mais par du temps, des risques, des
          pertes et des choix lourds de conséquences.
        </p>
        <p>
          L’illégal est une montée en puissance lente, visible et surveillée.
        </p>

        <h3>🧱 Hiérarchie des groupes illégaux</h3>

        <h4>1️⃣ Indépendants (Indé)</h4>
        <p>Petits groupes de 1 à 4 personnes.</p>
        <p>✅ Autorisé&nbsp;:</p>
        <ul className="reglement-list">
          <li>vente mineure ;</li>
          <li>rackets opportunistes limités ;</li>
          <li>vols ciblés cohérents.</li>
        </ul>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>revendiquer un territoire ;</li>
          <li>structures organisées ;</li>
          <li>recrutements massifs.</li>
        </ul>

        <h4>2️⃣ Sets</h4>
        <p>
          Unités locales affiliées ou futures affiliées à un gang (ex&nbsp;: set
          Chamberlain, set Davis...).
        </p>
        <p>Fonction&nbsp;:</p>
        <ul className="reglement-list">
          <li>contrôle local très restreint ;</li>
          <li>identité de quartier ;</li>
          <li>reconnaissance progressive.</li>
        </ul>
        <p>✅ Peuvent&nbsp;:</p>
        <ul className="reglement-list">
          <li>défendre leur zone ;</li>
          <li>intimider d’autres indés ;</li>
          <li>agir pour le gang affilié.</li>
        </ul>
        <p>❌ Ne peuvent pas&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>déclarer une guerre officielle ;</li>
          <li>négocier à grande échelle ;</li>
          <li>lancer seuls des projets lourds.</li>
        </ul>

        <h4>3️⃣ Gangs</h4>
        <p>Structures urbaines reconnues.</p>
        <p>Conditions&nbsp;:</p>
        <ul className="reglement-list">
          <li>plusieurs sets actifs ;</li>
          <li>activité RP constante ;</li>
          <li>identité claire ;</li>
          <li>validation staff.</li>
        </ul>
        <p>✅ Peuvent&nbsp;:</p>
        <ul className="reglement-list">
          <li>déclarer des conflits ;</li>
          <li>gérer des territoires ;</li>
          <li>coordonner des opérations ;</li>
          <li>recruter par RP.</li>
        </ul>
        <p>
          ⚠️ Un gang mal géré peut être rétrogradé ou dissous RP.
        </p>

        <h4>4️⃣ Organisations / MC</h4>
        <p>
          Groupes structurés, plus discrets, orientés logistique&nbsp;: trafic,
          blanchiment, influence indirecte, réseaux. Moins visibles que les
          gangs, mais souvent plus dangereux.
        </p>

        <h4>5️⃣ Cartels / Mafia</h4>
        <p>Sommet de l’illégal.</p>
        <p>Conditions&nbsp;:</p>
        <ul className="reglement-list">
          <li>RP long terme ;</li>
          <li>empire logistique ;</li>
          <li>dossiers validés ;</li>
          <li>exposition maximale aux risques.</li>
        </ul>
        <p>
          Un cartel attire autant la chute que la puissance : plus tu montes,
          plus tu tombes fort.
        </p>

        <h3>🗺️ Zones illégales officielles</h3>
        <ul className="reglement-list">
          <li>
            🟡 <strong>South Central</strong>&nbsp;: cœur du crime urbain, gangs
            historiques, tensions permanentes.
          </li>
          <li>
            🔵 <strong>Westside</strong>&nbsp;: territoire très disputé, où
            plusieurs gangs se partagent et contestent sans cesse les
            frontières. Rien n’y est acquis&nbsp;: chaque bloc peut changer de
            couleur.
          </li>
          <li>
            🔴 <strong>Barrio del Este</strong>&nbsp;: sud-est de la ville marqué
            par une forte influence latine. Culture, famille et quartier
            structurent le quotidien, et ceux qui brisent ces liens n’en sortent
            jamais indemnes.
          </li>
        </ul>
        <p>
          Toute action illégale hors logique de zone doit être justifiée RP.
        </p>

        <h3>🔒 Prise d’otage & rendez-vous</h3>
        <h4>Prise d’otage</h4>
        <p>Conditions obligatoires&nbsp;:</p>
        <ul className="reglement-list">
          <li>raison RP claire ;</li>
          <li>scène cohérente ;</li>
          <li>respect du Mass RP ;</li>
          <li>pas d’abus répétitif.</li>
        </ul>
        <p>
          <strong>Rançon max&nbsp;: 2 500 $ par otage.</strong> Pas de
          négociation abusive.
        </p>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>faux otages ;</li>
          <li>rush PO ;</li>
          <li>PO en zone safe ;</li>
          <li>PO juste après un rendez-vous (5 min + 2 km minimal).</li>
        </ul>

        <h4>Rendez-vous illégaux</h4>
        <ul className="reglement-list">
          <li>terrain accessible pour tous ;</li>
          <li>pas de hauteurs abusives ;</li>
          <li>pas de camping ;</li>
          <li>pas de tirs tant que les otages sont en jeu.</li>
        </ul>
        <p>
          Un rendez-vous mal géré peut déclencher sanctions RP, Mort RP ou
          dissolutions de groupes.
        </p>

        <h3>🏢 Braquages & entreprises</h3>
        <p>
          Les braquages dans des entreprises, commerces ou structures civiles
          sont <strong>possibles</strong>, mais doivent rester{" "}
          <strong>rares, cohérents et justifiés RP</strong>.
        </p>
        <ul className="reglement-list">
          <li>jamais en boucle sur les mêmes cibles ;</li>
          <li>jamais pour “farmer” de l’argent facilement ;</li>
          <li>toujours avec une vraie mise en scène RP.</li>
        </ul>
        <p>
          Si un groupe est rattrapé, identifié, arrêté ou condamné après ce
          genre de scènes, il s’expose à de lourdes{" "}
          <strong>sanctions pénales RP</strong> (longues peines, saisies,
          dissolutions partielles, etc.).
        </p>

        <h3>💀 Illégal & Mort RP</h3>
        <p>Une Mort RP peut intervenir&nbsp;:</p>
        <ul className="reglement-list">
          <li>suite à un conflit long ;</li>
          <li>suite à une trahison lourde ;</li>
          <li>suite à un no-fear extrême ;</li>
          <li>suite à une opération médicale ratée ;</li>
          <li>suite à un refus de coopération sous menace crédible.</li>
        </ul>
        <p>
          Tout refus déraisonnable face à une menace mortelle peut légitimer une
          Mort RP, sous validation staff.
        </p>

        <h3>⛔ Interdictions majeures (illégal)</h3>
        <ul className="reglement-list reglement-badlist">
          <li>freeloot ;</li>
          <li>racket totalement aléatoire et sans conflit ;</li>
          <li>forcer un retrait bancaire ;</li>
          <li>loot d’armes sans validation ;</li>
          <li>braquer des points de farm / revente illégaux ;</li>
          <li>utiliser l’illégal comme simple outil de farming.</li>
        </ul>
        <p>L’illégal implique prison, pertes, trahisons, Mort RP, wipes…</p>
      </section>

      {/* ======================= 5. MORT RP & ÉTATS CRITIQUES ======================= */}
      <section id="mort-rp" className="reglement-section">
        <h2>📕 Règlement — Mort RP & états critiques</h2>

        <h3>🧾 Préambule</h3>
        <p>
          La <strong>Mort RP</strong> est l’acte le plus grave et définitif du
          serveur. Elle représente la fin totale et irréversible d’un
          personnage. Ce n’est pas une punition automatique, mais un{" "}
          <strong>aboutissement RP</strong>.
        </p>

        <h3>💀 Définition</h3>
        <p>Une Mort RP&nbsp;:</p>
        <ul className="reglement-list">
          <li>entraîne un <strong>wipe immédiat</strong> du personnage ;</li>
          <li>supprime toute continuité RP ;</li>
          <li>
            interdit tout lien avec l’ancienne identité (famille, amis,
            criminels).
          </li>
        </ul>
        <p>
          Après une Mort RP&nbsp;: nouveau personnage, nouvelle identité, aucun
          transfert de biens, aucune continuité.
        </p>

        <h3>✅ Formes de Mort RP reconnues</h3>

        <h4>1️⃣ Mort RP par dossier</h4>
        <p>Conditions&nbsp;:</p>
        <ul className="reglement-list">
          <li>motivations 100 % RP ;</li>
          <li>contexte clair ;</li>
          <li>escalade préalable documentée ;</li>
          <li>recours de dernier niveau.</li>
        </ul>
        <p>
          Un dossier peut être refusé s’il est précipité, HRP ou basé sur une
          simple rancune.
        </p>

        <h4>2️⃣ Mort RP par circonstances</h4>
        <p>
          La Mort RP peut être déclenchée sans dossier préalable si les
          circonstances le justifient&nbsp;:
        </p>
        <ul className="reglement-list">
          <li>refus total de coopérer sous menace crédible ;</li>
          <li>no-fear répété face à des armes létales ;</li>
          <li>sabotage volontaire d’une scène grave ;</li>
          <li>
            tentative d’évasion irréaliste mettant tout le monde en danger.
          </li>
        </ul>
        <p>Cette Mort RP reste à l’appréciation du staff référent.</p>

        <h4>3️⃣ Mort RP médicale</h4>
        <p>
          La Mort RP peut résulter d’un état critique extrême, de blessures
          incompatibles avec la survie, d’une opération ratée ou d’un délai de
          prise en charge trop long.
        </p>
        <p>
          Les médecins jouent un rôle à risque&nbsp;: un acte mal exécuté, hors
          protocole ou techniquement raté peut entraîner une Mort RP validée
          médicalement.
        </p>

        <h3>🧬 Responsabilité du joueur</h3>
        <p>Un joueur peut provoquer sa propre Mort RP par&nbsp;:</p>
        <ul className="reglement-list">
          <li>refus de soins RP ;</li>
          <li>mensonge médical ;</li>
          <li>non-respect des consignes EMS ;</li>
          <li>fuite volontaire en état critique.</li>
        </ul>
        <p>
          La survie n’est jamais garantie. Jouer l’héroïsme irréaliste sous
          menace létale peut mener à une Mort RP.
        </p>

        <h3>🤝 Coopération sous menace</h3>
        <p>
          Lorsqu’un personnage est attaché, blessé, encerclé ou menacé
          d’exécution crédible, le refus systématique de coopérer est
          sanctionnable RP et peut aller jusqu’à une Mort RP (si non abusif).
        </p>
        <p>
          La victime doit montrer de la peur, considérer sérieusement sa survie
          et éviter l’héroïsme irréaliste.
        </p>

        <h3>❌ Interdictions formelles</h3>
        <ul className="reglement-list reglement-badlist">
          <li>Revenge RP après une Mort RP ;</li>
          <li>“frère / cousin / ami caché” pour continuer l’histoire ;</li>
          <li>menaces HRP pour éviter une Mort RP ;</li>
          <li>négociation hors cadre RP.</li>
        </ul>
        <p>
          Toute tentative de contourner une Mort RP est sévèrement sanctionnée.
        </p>

        <h3>🧑‍⚕️ EMS & Mort RP</h3>
        <ul className="reglement-list">
          <li>les EMS peuvent proposer une Mort RP ;</li>
          <li>ils doivent fournir un dossier médical RP détaillé ;</li>
          <li>ils sont supervisés par un référent.</li>
        </ul>

        <h3>🧾 Procédure</h3>
        <ul className="reglement-list">
          <li>signalement de la situation ;</li>
          <li>analyse par le référent ;</li>
          <li>validation ;</li>
          <li>scène supervisée ;</li>
          <li>wipe immédiat.</li>
        </ul>

        <h3>⚖️ Philosophie finale</h3>
        <p>
          À LS Original, on peut mourir, on peut perdre, et c’est ce qui donne
          du poids au RP. La Mort RP est une fin, mais aussi ce qui rend chaque
          décision importante.
        </p>
      </section>

      {/* ======================= 6. IMMOBILIER ======================= */}
      <section id="immobilier" className="reglement-section">
        <h2>📓 Règlement — Immobilier & habitation</h2>

        <h3>🧠 Philosophie immobilière</h3>
        <p>
          L’immobilier à LS Original n’est pas un simple point de spawn. Une
          habitation donne une identité, ancre un personnage et crée des enjeux
          légaux comme illégaux.
        </p>
        <p>Chaque propriété est localisée, adressée et traçable RP.</p>

        <h3>🏠 Types de propriétés</h3>
        <ul className="reglement-list">
          <li>appartement ;</li>
          <li>maison ;</li>
          <li>villa ;</li>
          <li>motel ;</li>
          <li>caravane ;</li>
          <li>entrepôt ;</li>
          <li>bureau professionnel ;</li>
          <li>garage.</li>
        </ul>
        <p>Chaque type a un usage précis et ne peut pas être détourné.</p>

        <h3>📍 Adresses RP</h3>
        <p>
          Toutes les propriétés disposent d’une rue officielle, d’un numéro RP
          et d’un quartier RP. Exemple&nbsp;:{" "}
          <em>247 Davis Ave — South Central</em>.
        </p>
        <p>Les adresses servent à&nbsp;:</p>
        <ul className="reglement-list">
          <li>contrats ;</li>
          <li>perquisitions ;</li>
          <li>livraisons ;</li>
          <li>enquêtes judiciaires ;</li>
          <li>RP postal & administratif.</li>
        </ul>

        <h3>🏗️ Placement des propriétés</h3>
        <p>Règles générales&nbsp;:</p>
        <ul className="reglement-list">
          <li>cohérence visuelle obligatoire ;</li>
          <li>aucune entrée en façade incohérente ;</li>
          <li>aucun placement “technique” abusif.</li>
        </ul>
        <p>❌ Interdits&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>portes factices (local électrique, mur plein) ;</li>
          <li>placements collés sans justification ;</li>
          <li>propriétés sur yachts ;</li>
          <li>garages sur trottoirs.</li>
        </ul>

        <h3>🏨 Motels & caravanes</h3>
        <p>
          Motels uniquement dans de véritables bâtiments de motel ; caravanes
          uniquement dans des parcs de caravanes. Mix interdit.
        </p>

        <h3>🚗 Garages</h3>
        <ul className="reglement-list">
          <li>devant une vraie porte ;</li>
          <li>grands garages (20–25 places) pour tours et villas ;</li>
          <li>maison + garage = indissociables.</li>
        </ul>
        <p>
          Il est interdit de louer / vendre un garage seul ou de multiplier les
          garages sans logique.
        </p>

        <h3>👔 Agents immobiliers</h3>
        <p>✅ Autorisé&nbsp;:</p>
        <ul className="reglement-list">
          <li>gestion locative ;</li>
          <li>ventes RP ;</li>
          <li>contrats notariés ;</li>
          <li>accompagnement des joueurs.</li>
        </ul>
        <p>❌ Interdit&nbsp;:</p>
        <ul className="reglement-list reglement-badlist">
          <li>divulguer des infos privées ;</li>
          <li>participer à l’illégal ;</li>
          <li>placer des propriétés douteuses ;</li>
          <li>“camping” de maisons.</li>
        </ul>
        <p>Une faute grave peut mener à un licenciement RP.</p>

        <h3>👤 Côté joueur</h3>
        <ul className="reglement-list">
          <li>1 villa max par joueur ;</li>
          <li>1 mois d’inactivité = suppression possible ;</li>
          <li>non-paiement = perte sans remboursement ;</li>
          <li>erreur de validation = responsabilité du joueur.</li>
        </ul>

        <h3>📄 Contrats & documents</h3>
        <p>Items RP officiels&nbsp;:</p>
        <ul className="reglement-list">
          <li>contrat de vente ;</li>
          <li>bail locatif ;</li>
          <li>attestation d’hébergement ;</li>
          <li>avis d’expulsion.</li>
        </ul>
        <p>Les faux documents sont un délit RP.</p>

        <h3>🗃️ Propriétés & illégal</h3>
        <p>Une habitation peut&nbsp;:</p>
        <ul className="reglement-list">
          <li>être perquisitionnée ;</li>
          <li>être mise sous scellés ;</li>
          <li>être saisie par décision judiciaire.</li>
        </ul>
        <p>
          Les coffres ne sont jamais “inviolables” sans RP lourd et dossier
          construit.
        </p>
      </section>

      {/* ======================= 7. ENTREPRISES & ÉCONOMIE ======================= */}
      <section id="economie" className="reglement-section reglement-section-last">
        <h2>📓 Règlement — Entreprises & économie</h2>

        <h3>🧠 Vision économique</h3>
        <p>
          LS Original repose sur une économie crédible, lente et méritée.
          L’argent ne doit jamais tomber gratuitement, être farmé sans RP ou
          écraser la narration.
        </p>
        <p>
          Chaque dollar doit pouvoir s’expliquer, se justifier RP et créer du
          jeu.
        </p>

        <h3>🧾 Le Job Center</h3>
        <p>
          Le <strong>Job Center</strong> est le point d’entrée légal de tout
          citoyen&nbsp;: accès aux métiers, reconversions, progression cohérente.
        </p>
        <p>
          Aucun métier public ou sensible n’est accessible sans validation
          (candidature, entretien, formation...).
        </p>

        <h3>🏭 Catégories de métiers</h3>
        <h4>Métiers publics</h4>
        <ul className="reglement-list">
          <li>EMS ;</li>
          <li>Police / Sheriff ;</li>
          <li>Gouvernement ;</li>
          <li>Justice.</li>
        </ul>
        <p>Accès par recrutement RP, entretiens et formations.</p>

        <h4>Métiers privés</h4>
        <ul className="reglement-list">
          <li>Taxi ;</li>
          <li>Immobilier ;</li>
          <li>Mécano ;</li>
          <li>Journaliste ;</li>
          <li>Sécurité privée ;</li>
          <li>Avocat.</li>
        </ul>
        <p>Accès via Job Center, entreprise privée ou dossier RP.</p>

        <h4>Métiers mineurs</h4>
        <ul className="reglement-list">
          <li>Livreur ;</li>
          <li>Dépanneur ;</li>
          <li>Entretien urbain, etc.</li>
        </ul>
        <p>
          Utiles pour les débuts RP, la réinsertion ou comme couverture
          (illégal).
        </p>

        <h3>🏢 Entreprises</h3>
        <p>Une entreprise est une entité RP complète, avec&nbsp;:</p>
        <ul className="reglement-list">
          <li>adresse ;</li>
          <li>capital ;</li>
          <li>dirigeant légal ;</li>
          <li>registre d’employés ;</li>
          <li>trésorerie.</li>
        </ul>

        <h3>👑 Dirigeant d’entreprise</h3>
        <p>Le patron est RP responsable&nbsp;:</p>
        <ul className="reglement-list">
          <li>de la fiscalité ;</li>
          <li>du recrutement ;</li>
          <li>du comportement de ses employés.</li>
        </ul>
        <p>
          Tout abus entraîne des sanctions RP, tandis qu’une bonne gestion peut
          mener à une vraie influence (politique, médiatique, illégale).
        </p>

        <h3>💸 Salaires & argent</h3>
        <ul className="reglement-list">
          <li>pas d’auto-versement abusif ;</li>
          <li>salaires cohérents avec le rôle ;</li>
          <li>absence prolongée = suspension possible.</li>
        </ul>
        <p>Les salaires ne remplacent jamais le RP.</p>

        <h3>📊 Comptabilité & contrôles</h3>
        <p>Toute entreprise peut subir&nbsp;:</p>
        <ul className="reglement-list">
          <li>contrôle fiscal ;</li>
          <li>enquête judiciaire ;</li>
          <li>audit administratif.</li>
        </ul>
        <p>La falsification comptable est un crime RP.</p>

        <h3>⚖️ Lien avec la justice</h3>
        <p>
          Les contrats peuvent être contestés, les licenciements joués en RP, et
          des poursuites sont possibles. Légal ≠ intouchable.
        </p>

        <h3>🔄 Reconversion professionnelle</h3>
        <p>
          La reconversion est autorisée, mais toujours RP, jamais instantanée,
          et sans abus de changement de job pour optimiser le gameplay.
        </p>

        <h3>❌ Interdictions majeures (économie)</h3>
        <ul className="reglement-list reglement-badlist">
          <li>sociétés écrans uniquement illégales ;</li>
          <li>entreprises servant uniquement de machine à cash illégal ;</li>
          <li>double emploi incompatible ;</li>
          <li>patrons fantômes.</li>
        </ul>

        <h3 className="reglement-highlight">
          LS Original privilégie la narration, pas la performance.
        </h3>
      </section>
    </div>
  );
}

export default Reglement;
