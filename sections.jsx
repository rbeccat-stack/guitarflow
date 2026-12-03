/* global React, MiniCard, BigCard, HeroCards */
const { useState: useS, useEffect: useE, useRef: useR } = React;

/* ============== TRACKING (no-op si tracking.js absent) ============== */
const track = (ev, p) => { if (typeof window.gfTrack === "function") window.gfTrack(ev, p); };

/* ============== SWIPE ==============
   Retourne les handlers pointer à poser sur un deck : un glissement horizontal
   de 40px+ appelle onLeft/onRight, un tap (peu de mouvement) laisse le onClick
   du parent faire son travail. Fonctionne souris, doigt et stylet. */
function useSwipe(onLeft, onRight) {
  const start = useR(null);
  const moved = useR(false);
  return {
    onPointerDown: (e) => { start.current = { x: e.clientX, y: e.clientY }; moved.current = false; },
    onPointerMove: (e) => {
      if (!start.current) return;
      if (Math.abs(e.clientX - start.current.x) > 10) moved.current = true;
    },
    onPointerUp: (e) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x, dy = e.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? onLeft() : onRight(); }
    },
    onPointerCancel: () => { start.current = null; },
    // Après un glissement, on avale le click qui suit pour ne pas avancer deux fois.
    onClickCapture: (e) => { if (moved.current) { e.stopPropagation(); moved.current = false; } },
  };
}

/* ============== ENVOI DES INSCRIPTIONS ==============
   Deux destinations possibles, lues dans window.GF_CONFIG :
   - hubspot.formId renseigné → API Forms de HubSpot (adresse publique, aucune
     clé dans le code). Le formulaire HubSpot doit contenir les champs email,
     source_acquisition, vision et location, sinon HubSpot refuse l'envoi.
   - sinon formEndpoint → POST JSON à plat (webhook Make, n8n, Formspree…).
   Rien de renseigné : le formulaire simule le succès sans rien envoyer. */
function sourceAcquisition(attribution) {
  // Premier contact : même logique que guitarflow.fr/cours (utm_source, sinon
  // le site d'où vient le visiteur, sinon direct).
  const first = attribution.first || {};
  if (first.utm_source) return first.utm_source;
  try { if (first.referrer) return new URL(first.referrer).hostname.replace(/^www\./, ""); } catch (e) { /* referrer illisible */ }
  return "direct";
}

function buildLeadRequest(email, location, attribution) {
  const cfg = window.GF_CONFIG || {};
  const hs = cfg.hubspot || {};
  if (hs.portalId && hs.formId) {
    const hutk = (document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/) || [])[1];
    const context = { pageUri: window.location.href, pageName: document.title };
    if (hutk) context.hutk = hutk;
    return {
      // Portail en région EU1 : même hôte que /cours (api-eu1.hsforms.com).
      url: "https://api" + (cfg.hubspotRegion === "na1" ? "" : "-eu1") + ".hsforms.com/submissions/v3/integration/submit/" + hs.portalId + "/" + hs.formId,
      body: {
        fields: [
          { objectTypeId: "0-1", name: "email", value: email },
          { objectTypeId: "0-1", name: "source_acquisition", value: sourceAcquisition(attribution) },
          { objectTypeId: "0-1", name: "vision", value: attribution.vision || "defis" },
          { objectTypeId: "0-1", name: "location", value: location },
        ],
        context,
      },
    };
  }
  if (cfg.formEndpoint) {
    return { url: cfg.formEndpoint, body: { email, location, page: window.location.href, ...attribution } };
  }
  return null;
}

/* ============== EMAIL FIELD ============== */
function EmailField({ variant = "light", location = "hero", onSuccess }) {
  const [email, setEmail] = useS("");
  const [hp, setHp] = useS("");           // honeypot : un humain ne le remplit jamais
  const [error, setError] = useS("");
  const [busy, setBusy] = useS(false);
  const [done, setDone] = useS(false);
  const inputRef = useR(null);
  const errId = "field-err-" + location;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const submit = async (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!re.test(value)) {
      setError("Entre une adresse email valide, par exemple ton@email.com.");
      track("lead_error", { location, reason: "invalid_email" });
      inputRef.current && inputRef.current.focus();
      return;
    }
    if (hp) { setDone(true); return; } // robot : on fait semblant, on n'envoie rien
    setError("");
    const attribution = typeof window.gfAttribution === "function" ? window.gfAttribution() : {};
    const request = buildLeadRequest(value, location, attribution);
    if (request) {
      setBusy(true);
      try {
        const res = await fetch(request.url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(request.body),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
      } catch (err) {
        setBusy(false);
        setError("L'inscription n'est pas passée. Réessaie dans un instant.");
        track("lead_error", { location, reason: "network" });
        return;
      }
      setBusy(false);
    }
    setDone(true);
    track("lead_submit", { location, vision: attribution.vision });
    onSuccess && onSuccess(value);
  };

  if (done) {
    return (
      <div className="success" role="status">
        <span className="success__check">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        </span>
        Tu es sur la liste. On te tient au courant.
      </div>);
  }
  return (
    <div className="field-wrap">
      <form className={"field" + (error ? " field--error" : "")} onSubmit={submit} noValidate>
        <input
          ref={inputRef}
          type="email" inputMode="email" autoComplete="email" required
          value={email}
          onChange={(e) => {setEmail(e.target.value);if (error) setError("");}}
          placeholder="ton@email.com"
          aria-label="Adresse email"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errId : undefined}
          disabled={busy} />
        <input
          type="text" name="website" tabIndex={-1} autoComplete="off"
          value={hp} onChange={(e) => setHp(e.target.value)}
          className="field__hp" aria-hidden="true" />
        <button type="submit" className="btn btn--primary btn--lg" disabled={busy}>
          {busy ? "Un instant…" : "Rejoindre la liste"}
        </button>
      </form>
      {error && <p className="field-error" id={errId} role="alert">{error}</p>}
    </div>);
}

/* ============== NAV ============== */
function Nav() {
  const [scrolled, setScrolled] = useS(false);
  useE(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={"nav" + (scrolled ? " is-scrolled" : "")} aria-label="Navigation principale">
      <div className="container nav__inner">
        <a href="#top" className="logo" aria-label="Guitar Flow, retour en haut">
          Guitar Flow<span className="logo__sq" aria-hidden="true"></span>
        </a>
        <div className="nav__links">
          <a href="#solution">Le deck</a>
          <a href="#comment">Comment jouer</a>
          <a href="#categories">Catégories</a>
          {/* <a href="Blog.html" className="nav__blog">Blog</a> */}
        </div>
        <a href="#cta" className="btn btn--primary" onClick={() => track("cta_click", { location: "nav" })}>Rejoindre la liste</a>
      </div>
    </nav>);

}

/* ============== HERO ============== */
function Hero({ density = "breathing", cardStyle = "illustrated", vision = "defis", onSetVision }) {
  const isCaged = vision === "caged";
  const deckRef = useR(null);
  useE(() => {
    const t = setTimeout(() => deckRef.current && deckRef.current.classList.add("is-fanned"), 220);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__vision">
            <div className="hero__vision-row">
              {/* les deux moitiés du deck restent visibles : c'est ce qui dit
                  qu'il s'agit d'un seul produit, pas de deux */}
              <div className="vision-switch" role="group" aria-label="Choisir la vision du deck">
                <button
                  type="button"
                  className={"vision-switch__opt" + (isCaged ? "" : " is-active")}
                  onClick={() => { onSetVision("defis"); track("vision_switch", { vision: "defis" }); }}
                  aria-pressed={!isCaged}
                >Défis créatifs</button>
                <button
                  type="button"
                  className={"vision-switch__opt" + (isCaged ? " is-active" : "")}
                  onClick={() => { onSetVision("caged"); track("vision_switch", { vision: "caged" }); }}
                  aria-pressed={isCaged}
                >Système CAGED</button>
              </div>
              <svg className="vision-arrow" viewBox="0 0 124 58" fill="none" aria-hidden="true">
                <path d="M118 13C99 4 62 6 40 20c-9 6-16 9-28 11" strokeLinecap="round"/>
                <path d="M12 31c6 1 12 3 17 7" strokeLinecap="round"/>
                <path d="M12 31c5-3 9-7 12-12" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="hero__deckline">Les deux jeux dans un seul deck de 83 cartes.</p>
          </div>
          <h1 className="h-display">
            {isCaged ? "Maîtrise ton manche" : "Mets ton jeu à l'épreuve."}
          </h1>
          {isCaged ?
            <p className="lead hero__sub"><b>35 positions d'accord</b> pour cartographier ton manche.</p> :
            <p className="lead hero__sub"><b>48 défis créatifs</b> pour développer ton jeu et kiffer un maximum.</p>
          }
        </div>

        {(() => {
          // 24 CI : Am → Asus4 ; ordre mélangé
          const cagedCI = [
            "CAGED-INTERVALLES_E7","CAGED-INTERVALLES_Cmaj7","CAGED-INTERVALLES_Gm","CAGED-INTERVALLES_Amaj7",
            "CAGED-INTERVALLES_D7","CAGED-INTERVALLES_Em","CAGED-INTERVALLES_Asus4","CAGED-INTERVALLES_Gmaj7",
            "CAGED-INTERVALLES_C7","CAGED-INTERVALLES_Dsus4","CAGED-INTERVALLES_A","CAGED-INTERVALLES_G7",
            "CAGED-INTERVALLES_Cm","CAGED-INTERVALLES_Esus2","CAGED-INTERVALLES_Dmaj7","CAGED-INTERVALLES_Am7",
            "CAGED-INTERVALLES_G","CAGED-INTERVALLES_Csus2","CAGED-INTERVALLES_E","CAGED-INTERVALLES_D",
            "CAGED-INTERVALLES_A7","CAGED-INTERVALLES_Emaj7","CAGED-INTERVALLES_C","CAGED-INTERVALLES_Dm",
          ];
          // 24 CN : Am → Gm7 ; ordre mélangé différemment
          const cagedCN = [
            "CAGED-NOTES_Dm","CAGED-NOTES_G7","CAGED-NOTES_Amaj7","CAGED-NOTES_E7",
            "CAGED-NOTES_Csus2","CAGED-NOTES_Dmaj7","CAGED-NOTES_Am7","CAGED-NOTES_Gm",
            "CAGED-NOTES_C7","CAGED-NOTES_Esus2","CAGED-NOTES_A","CAGED-NOTES_Dsus4",
            "CAGED-NOTES_Cm","CAGED-NOTES_Emaj7","CAGED-NOTES_D7","CAGED-NOTES_G",
            "CAGED-NOTES_A7","CAGED-NOTES_Gmaj7","CAGED-NOTES_E","CAGED-NOTES_Cmaj7",
            "CAGED-NOTES_D","CAGED-NOTES_Gm7","CAGED-NOTES_Em","CAGED-NOTES_C",
          ];

          // Non-CAGED : 48 cartes, greedy interleave par catégorie (jamais deux de suite)
          const nonCagedGroups = [
            { cat: "CO", cards: ["CONTRAINTE_CLUSTER","CONTRAINTE_CONTRAINTE-LIBRE","CONTRAINTE_HONORE-L-ERREUR","CONTRAINTE_HORIZONTAL","CONTRAINTE_L-OPPOSE","CONTRAINTE_MOINS-PLUS","CONTRAINTE_OCTAVE","CONTRAINTE_PREMIER-JET-FINAL","CONTRAINTE_SLOW-MOTION","CONTRAINTE_ZONE-AVEUGLE"] },
            { cat: "SU", cards: ["STRUCTURE_ASYMETRIE","STRUCTURE_BOUCLE-EVOLUTIVE","STRUCTURE_CLIMAX","STRUCTURE_CRESCENDO","STRUCTURE_DIALOGUE","STRUCTURE_FAUSSE-FIN","STRUCTURE_FORME-ABA","STRUCTURE_LONGUE-INTRO","STRUCTURE_QUESTION-REPONSE","STRUCTURE_SUITE-ENCHAINEE"] },
            { cat: "TE", cards: ["TECHNIQUE_BEND","TECHNIQUE_GHOST-NOTES","TECHNIQUE_HAMMER-ON","TECHNIQUE_HARMONIQUE-ARTIFICIELLE","TECHNIQUE_LEGATO","TECHNIQUE_PULL-OFF","TECHNIQUE_SLIDE","TECHNIQUE_TREMOLO","TECHNIQUE_VIBRATO"] },
            { cat: "RY", cards: ["RYTHME_CROCHE-POINTEE","RYTHME_DECALAGE-DEMI-TEMPS","RYTHME_DOUBLE-CROCHE","RYTHME_ONE-NOTE-GROOVE","RYTHME_SILENCE-TEMPS-FORT","RYTHME_STACCATO","RYTHME_SYNCOPE-ET-DU-DEUX","RYTHME_TRIOLET"] },
            { cat: "GI", cards: ["GIMMICK_ACCORD-CHROMATIQUE","GIMMICK_ACCORD-SUSPENDU","GIMMICK_ADD9","GIMMICK_HARMONIQUE-NATURELLES","GIMMICK_LINE-CLICHE","GIMMICK_OPEN-VOICINGS"] },
            { cat: "HA", cards: ["HARMONIE_ACCORD-D-EMPRUNT","HARMONIE_AVOID-NOTES","HARMONIE_BLUE-NOTE","HARMONIE_CHROMATISME","HARMONIE_PENTATONIQUE-STRICTE"] },
          ];
          const ncQueues = nonCagedGroups.map(g => ({ cat: g.cat, cards: [...g.cards] }));
          const nonCaged = [];
          let lastNcCat = null;
          while (ncQueues.some(q => q.cards.length > 0)) {
            ncQueues.sort((a, b) => b.cards.length - a.cards.length);
            const pick = ncQueues.find(q => q.cards.length > 0 && q.cat !== lastNcCat)
                      || ncQueues.find(q => q.cards.length > 0);
            nonCaged.push("visuelles-cartes/" + pick.cards.shift() + ".svg");
            lastNcCat = pick.cat;
          }

          // Tressage final : CI → non-CAGED → CN → non-CAGED → CI → ...
          // 12 tours = 48 cartes visibles (au lieu de 96) : la boucle dure
          // ~100 s, personne ne la regarde plus longtemps, et on divise par
          // deux les requêtes SVG au chargement — ce qui compte pour le LCP
          // mesuré par Google Ads.
          const HERO_ROUNDS = 12;
          const interleaved = [];
          for (let i = 0; i < HERO_ROUNDS; i++) {
            interleaved.push("visuelles-cartes/" + cagedCI[i] + ".svg");
            interleaved.push(nonCaged[i * 2]);
            interleaved.push("visuelles-cartes/" + cagedCN[i] + ".svg");
            interleaved.push(nonCaged[i * 2 + 1]);
          }

          // ~80px/s ; slot = 160px + 12px gap = 172px
          const duration = Math.round(interleaved.length * 172 / 80);

          return (
            <div className="herodeck" ref={deckRef} aria-hidden="true">
              <div className="herodeck__glow"></div>
              <div className="herodeck__track" style={{ animationDuration: duration + "s" }}>
                {[...interleaved, ...interleaved].map((src, i) => (
                  <div className="herodeck__slot" key={i}>
                    <img src={src} alt="" className="herocard-img" width="550" height="825" loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Hors de .hero__copy : sur desktop il reste sous le texte (grille),
            en une colonne il passe sous le deck qui défile */}
        <div className="hero__form-wrap">
          <EmailField variant="light" location="hero" />
        </div>
      </div>
    </section>);}

/* ============== PROBLÈME ============== */
function Problem() {
  const items = [
  { q: "Je m'assois avec ma guitare et je joue les 4 mêmes accords depuis six mois. Je m'en rends compte. Je continue quand même.", who: "Mathieu", initial: "M", age: 29 },
  { q: "J'ai trente fragments enregistrés sur mon tel. Aucun n'est terminé. Je tourne en rond et je le sais.", who: "Léa", initial: "L", age: 33 },
  { q: "Je connais la théorie. Modes, gammes, harmonisation. Mais quand je prends la guitare : rien. Le vide.", who: "Antoine", initial: "A", age: 26 }];

  return (
    <section className="section section--alt" id="probleme">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Tu connais tes accords.<br />Mais rien ne sort.</h2>
        </div>
        <div className="problem-grid">
          {items.map((v, i) =>
          <article className="verbatim" key={i}>
              <span className="verbatim__qmark">"</span>
              <p className="verbatim__quote">{v.q}</p>
              <div className="verbatim__author">
                <span className="verbatim__avatar">{v.initial}.</span>
                <div>
                  <div className="verbatim__name">{v.who[0]}. — {v.age} ans</div>
                  <div className="verbatim__src">Guitariste, Reddit</div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============== SHOWCASE CARD DECK ============== */
function ShowcaseCardDeck({ cards }) {
  const [idx, setIdx] = useS(0);
  const n = cards.length;
  const next = () => { setIdx((p) => (p + 1) % n); track("deck_interact", { deck: "showcase" }); };
  const prev = () => { setIdx((p) => (p - 1 + n) % n); track("deck_interact", { deck: "showcase" }); };
  const swipe = useSwipe(next, prev);
  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {e.preventDefault();next();}
    if (e.key === "ArrowLeft") {e.preventDefault();prev();}
  };
  return (
    <div className="sc-deck">
      <div className="sc-deck__stack" role="button" tabIndex={0} onClick={next} onKeyDown={onKey} {...swipe}
        aria-label={"Exemple de carte " + (idx + 1) + " sur " + n + ". Carte suivante"}>
        {cards.map((src, i) =>
          <img key={i} src={src} alt="" draggable="false"
            className={"sc-deck__card" + (i === idx ? " is-active" : "")} />
        )}
      </div>
      <div className="sc-deck__nav">
        <button type="button" className="deck-arrow" onClick={prev} aria-label="Carte précédente">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div className="sc-deck__dots" role="tablist" aria-label="Choisir une carte">
          {cards.map((_, i) =>
            <button type="button" key={i} role="tab" aria-selected={i === idx} aria-label={"Carte " + (i + 1)}
              className={"sc-deck__dot" + (i === idx ? " is-on" : "")} onClick={() => setIdx(i)}><i></i></button>
          )}
        </div>
        <button type="button" className="deck-arrow" onClick={next} aria-label="Carte suivante">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>
      <p className="sc-deck__hint" aria-hidden="true"><span className="hint--desktop">Clique ou glisse pour défiler</span><span className="hint--mobile">Glisse pour défiler</span></p>
    </div>);
}

/* ============== SHOWCASE CONTRAINTES ============== */
function Showcase_contraintes() {
  const cards = [
  "visuelles-cartes/RYTHME_SILENCE-TEMPS-FORT.svg",
  "visuelles-cartes/HARMONIE_AVOID-NOTES.svg",
  "visuelles-cartes/GIMMICK_LINE-CLICHE.svg",
  "visuelles-cartes/CONTRAINTE_HORIZONTAL.svg",
  "visuelles-cartes/TECHNIQUE_VIBRATO.svg"];

  return (
    <section className="section" id="solution">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">De la contrainte naît la créativité</h2>
        </div>
        <div className="solution-grid">
          <div className="solution-cardwrap">
            <ShowcaseCardDeck cards={cards} />
          </div>
          <div className="solution-side">
            <p className="lead">Chaque carte est une contrainte créative. Le but n'est pas d'apprendre mais passer à l'action et commencer simplement, sans prise de tête.</p>
          </div>
        </div>
      </div>
    </section>);

}

/* ============== SHOWCASE CAGED ============== */
function Showcase_CAGED() {
  const cards = [
  "visuelles-cartes/CAGED-INTERVALLES_D.svg",
  "visuelles-cartes/CAGED-NOTES_Dm.svg",
  "visuelles-cartes/CAGED-INTERVALLES_Dsus2.svg",
  "visuelles-cartes/CAGED-NOTES_Dsus4.svg",
  "visuelles-cartes/CAGED-INTERVALLES_Dmaj7.svg",
  "visuelles-cartes/CAGED-NOTES_Dm7.svg",
  "visuelles-cartes/CAGED-INTERVALLES_D7.svg"];

  return (
    <section className="section" id="solution">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Une nouvelle vision du manche</h2>
        </div>
        <div className="solution-grid">
          <div className="solution-cardwrap">
            <ShowcaseCardDeck cards={cards} />
          </div>
          <div className="solution-side">
            <p className="lead">Chaque carte représente un type d'accord dans une des 5 positions du CAGED. Tu peux t'en servir comme départ d'une compo, explorer un nouvel endroit du manche, tester des idées. Tout est possible.</p>
          </div>
        </div>
      </div>
    </section>);

}

window.ShowcaseCardDeck = ShowcaseCardDeck;
window.Showcase_contraintes = Showcase_contraintes;
window.Showcase_CAGED = Showcase_CAGED;
/* ============== COMMENT ÇA MARCHE ============== */
function HowTo({ vision = "defis" }) {
  const allGroups = [
  {
    cat: "Créatif",
    color: "var(--orange-500)",
    vol: "48 cartes",
    sub: ["5 catégories", "Rythme, Harmonie, Technique, Structure, Gimmick."],
    uses: [
    { name: "Page blanche", ctx: "nouvelle compo", desc: "Pioche des contraintes et place les dans tes compos." },
    { name: "Transformation", ctx: "compo existante", desc: "Enrichi un de tes morceaux déjà existant et laisse les cartes décider." },
    { name: "Hardcore mode", ctx: "impro", desc: "Place une des contraintes pendant ton impro." }] },

  {
    cat: "CAGED",
    color: "var(--blue-500)",
    vol: "35 cartes recto-verso",
    sub: ["2 visions", "intervalles et noms des notes."],
    uses: [
    { name: "Transposition", ctx: "déplacer", desc: "Redécouvre un plan ou une progression dans une autre position." },
    { name: "Prison", ctx: "se limiter", desc: "Impose toi de composer ou d'improviser dans une position tirée au sort." },
    { name: "Liaison", ctx: "explorer", desc: "Pioche plusieurs positions, connecte les et redécouvre ton manche." }] }];

  // Créatif en vision défis, CAGED en vision CAGED — jamais les deux
  const groups = [allGroups[vision === "caged" ? 1 : 0]];

  return (
    <section className="section section--alt" id="comment">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Plusieurs modes de jeu</h2>
        </div>
        <div className="usage-grid usage-grid--single">
          {groups.map((g, i) =>
          <article className="usage-panel" key={i} style={{ "--cat": g.color }}>
              <div className="usage-panel__head">
                <h3 className="usage-panel__cat">{g.cat}</h3>
              </div>
              <p className="usage-panel__sub">
                {/* flèche dessinée, à la couleur de la bande du panneau ; elle reste
                    collée à son libellé, jamais seule en fin de ligne */}
                <span className="usage-panel__lead">
                  {g.sub[0]}
                  <svg className="usage-panel__arrow" viewBox="0 0 24 12" fill="none" aria-hidden="true">
                    <path d="M1 6h21M17 1.5 22 6l-5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {g.sub[1]}
              </p>
              <ol className="usage-list">
                {g.uses.map((u, j) =>
              <li className="use-case" key={j}>
                    <div className="use-case__line">
                      <span className="use-case__name">{u.name}</span>
                      {u.ctx && <span className="use-case__ctx">{u.ctx}</span>}
                    </div>
                    <p className="use-case__desc">{u.desc}</p>
                  </li>
              )}
              </ol>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============== CATÉGORIES (2x2) ============== */
function CatCard({ c, color }) {
  const [idx, setIdx] = useS(0);
  const n = c.cards.length;
  const next = () => { setIdx((p) => (p + 1) % n); track("deck_interact", { deck: "categories" }); };
  const prev = () => { setIdx((p) => (p - 1 + n) % n); track("deck_interact", { deck: "categories" }); };
  const swipe = useSwipe(next, prev);
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {e.preventDefault();next();}
    if (e.key === "ArrowLeft") {e.preventDefault();prev();}
  };
  return (
    <article className="cat-card" style={{ "--cat": color }}>
      <div className="cat-card__body">
        <h3 className="cat-card__title">{c.title}</h3>
        <p className="cat-card__desc">{c.desc}</p>
        {/* une bande de repères, pas des cartes dans la carte */}
        {c.stats && (
          <dl className="cat-card__stats">
            {c.stats.map((s, i) =>
              <div className="cat-stat" key={i}>
                <dt className="cat-stat__lbl">{s.lbl}</dt>
                <dd className="cat-stat__num">{s.num}</dd>
              </div>
            )}
          </dl>
        )}
      </div>
      <div className="cat-stage-wrap">
        <div
          className="cat-stage"
          role="button"
          tabIndex={0}
          aria-label={"Exemples de cartes " + c.title + ", " + (idx + 1) + " sur " + n + ". Carte suivante"}
          onClick={next}
          onKeyDown={onKey}
          {...swipe}>
          <div className="cat-stage__hint" aria-hidden="true">
            <div className="cat-stage__deck"><span></span><span></span><span></span></div>
            <span className="cat-stage__hint-label">Survole pour piocher</span>
          </div>
          <div className="cat-stage__cards">
            {c.cards.map((src, i) =>
            <img
              key={i}
              src={src}
              alt={i === idx ? c.title + " — exemple " + (i + 1) : ""}
              className={"cat-stage__card" + (i === idx ? " is-active" : "")}
              draggable="false" />
            )}
          </div>
        </div>
        <div className="cat-stage__counter">
          <div className="cat-stage__nav">
            <button type="button" className="deck-arrow" onClick={prev} aria-label="Carte précédente">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <span className="cat-stage__index" aria-live="polite">{String(idx + 1).padStart(2, '0')}<span className="cat-stage__total"> / {String(n).padStart(2, '0')}</span></span>
            <button type="button" className="deck-arrow" onClick={next} aria-label="Carte suivante">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>
          <span className="cat-stage__cta" aria-hidden="true"><span className="hint--desktop">Clique ou glisse</span><span className="hint--mobile">Glisse pour changer</span></span>
        </div>
      </div>
    </article>);

}

function Categories({ vision = "defis" }) {
  const allCats = [
  { color: "var(--orange-500)", title: "Créatif", desc: <>48 possibilités de penser différemment et apporter de la fraîcheur à ton jeu.</>,
    stats: [{num:"48",lbl:"Cartes"},{num:"5",lbl:"Catégories"},{num:"∞",lbl:"Combinaisons"}],
    cards: [
    "visuelles-cartes/CONTRAINTE_CLUSTER.svg",
    "visuelles-cartes/CONTRAINTE_CONTRAINTE-LIBRE.svg",
    "visuelles-cartes/CONTRAINTE_HONORE-L-ERREUR.svg",
    "visuelles-cartes/CONTRAINTE_HORIZONTAL.svg",
    "visuelles-cartes/CONTRAINTE_L-OPPOSE.svg",
    "visuelles-cartes/CONTRAINTE_MOINS-PLUS.svg",
    "visuelles-cartes/CONTRAINTE_OCTAVE.svg",
    "visuelles-cartes/CONTRAINTE_PREMIER-JET-FINAL.svg",
    "visuelles-cartes/CONTRAINTE_SLOW-MOTION.svg",
    "visuelles-cartes/CONTRAINTE_ZONE-AVEUGLE.svg",
    "visuelles-cartes/GIMMICK_ACCORD-CHROMATIQUE.svg",
    "visuelles-cartes/GIMMICK_ACCORD-SUSPENDU.svg",
    "visuelles-cartes/GIMMICK_ADD9.svg",
    "visuelles-cartes/GIMMICK_HARMONIQUE-NATURELLES.svg",
    "visuelles-cartes/GIMMICK_LINE-CLICHE.svg",
    "visuelles-cartes/GIMMICK_OPEN-VOICINGS.svg",
    "visuelles-cartes/HARMONIE_ACCORD-D-EMPRUNT.svg",
    "visuelles-cartes/HARMONIE_AVOID-NOTES.svg",
    "visuelles-cartes/HARMONIE_BLUE-NOTE.svg",
    "visuelles-cartes/HARMONIE_CHROMATISME.svg",
    "visuelles-cartes/HARMONIE_PENTATONIQUE-STRICTE.svg",
    "visuelles-cartes/RYTHME_CROCHE-POINTEE.svg",
    "visuelles-cartes/RYTHME_DECALAGE-DEMI-TEMPS.svg",
    "visuelles-cartes/RYTHME_DOUBLE-CROCHE.svg",
    "visuelles-cartes/RYTHME_ONE-NOTE-GROOVE.svg",
    "visuelles-cartes/RYTHME_SILENCE-TEMPS-FORT.svg",
    "visuelles-cartes/RYTHME_STACCATO.svg",
    "visuelles-cartes/RYTHME_SYNCOPE-ET-DU-DEUX.svg",
    "visuelles-cartes/RYTHME_TRIOLET.svg",
    "visuelles-cartes/STRUCTURE_ASYMETRIE.svg",
    "visuelles-cartes/STRUCTURE_BOUCLE-EVOLUTIVE.svg",
    "visuelles-cartes/STRUCTURE_CLIMAX.svg",
    "visuelles-cartes/STRUCTURE_CRESCENDO.svg",
    "visuelles-cartes/STRUCTURE_DIALOGUE.svg",
    "visuelles-cartes/STRUCTURE_FAUSSE-FIN.svg",
    "visuelles-cartes/STRUCTURE_FORME-ABA.svg",
    "visuelles-cartes/STRUCTURE_LONGUE-INTRO.svg",
    "visuelles-cartes/STRUCTURE_QUESTION-REPONSE.svg",
    "visuelles-cartes/STRUCTURE_SUITE-ENCHAINEE.svg",
    "visuelles-cartes/TECHNIQUE_BEND.svg",
    "visuelles-cartes/TECHNIQUE_GHOST-NOTES.svg",
    "visuelles-cartes/TECHNIQUE_HAMMER-ON.svg",
    "visuelles-cartes/TECHNIQUE_HARMONIQUE-ARTIFICIELLE.svg",
    "visuelles-cartes/TECHNIQUE_LEGATO.svg",
    "visuelles-cartes/TECHNIQUE_PULL-OFF.svg",
    "visuelles-cartes/TECHNIQUE_SLIDE.svg",
    "visuelles-cartes/TECHNIQUE_TREMOLO.svg",
    "visuelles-cartes/TECHNIQUE_VIBRATO.svg"] },
  { color: "var(--blue-500)", title: "CAGED", desc: <>Cartographie complète du manche — positions majeures, mineures, septièmes et suspendues.</>,
    stats: [{num:"35",lbl:"Cartes recto-verso"},{num:"5",lbl:"Formes"},{num:"∞",lbl:"Combinaisons"}],
    cards: [
    "visuelles-cartes/CAGED-INTERVALLES_C.svg",
    "visuelles-cartes/CAGED-INTERVALLES_C7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Cm.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Cm7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Cmaj7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Csus2.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Csus4.svg",
    "visuelles-cartes/CAGED-NOTES_C.svg",
    "visuelles-cartes/CAGED-NOTES_C7.svg",
    "visuelles-cartes/CAGED-NOTES_Cm.svg",
    "visuelles-cartes/CAGED-NOTES_Cm7.svg",
    "visuelles-cartes/CAGED-NOTES_Cmaj7.svg",
    "visuelles-cartes/CAGED-NOTES_Csus2.svg",
    "visuelles-cartes/CAGED-NOTES_Csus4.svg",
    "visuelles-cartes/CAGED-INTERVALLES_A.svg",
    "visuelles-cartes/CAGED-INTERVALLES_A7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Am.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Am7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Amaj7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Asus2.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Asus4.svg",
    "visuelles-cartes/CAGED-NOTES_A.svg",
    "visuelles-cartes/CAGED-NOTES_A7.svg",
    "visuelles-cartes/CAGED-NOTES_Am.svg",
    "visuelles-cartes/CAGED-NOTES_Am7.svg",
    "visuelles-cartes/CAGED-NOTES_Amaj7.svg",
    "visuelles-cartes/CAGED-NOTES_Asus2.svg",
    "visuelles-cartes/CAGED-NOTES_Asus4.svg",
    "visuelles-cartes/CAGED-INTERVALLES_G.svg",
    "visuelles-cartes/CAGED-INTERVALLES_G7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Gm.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Gm7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Gmaj7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Gsus2.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Gsus4.svg",
    "visuelles-cartes/CAGED-NOTES_G.svg",
    "visuelles-cartes/CAGED-NOTES_G7.svg",
    "visuelles-cartes/CAGED-NOTES_Gm.svg",
    "visuelles-cartes/CAGED-NOTES_Gm7.svg",
    "visuelles-cartes/CAGED-NOTES_Gmaj7.svg",
    "visuelles-cartes/CAGED-NOTES_Gsus2.svg",
    "visuelles-cartes/CAGED-NOTES_Gsus4.svg",
    "visuelles-cartes/CAGED-INTERVALLES_E.svg",
    "visuelles-cartes/CAGED-INTERVALLES_E7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Em.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Em7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Emaj7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Esus2.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Esus4.svg",
    "visuelles-cartes/CAGED-NOTES_E.svg",
    "visuelles-cartes/CAGED-NOTES_E7.svg",
    "visuelles-cartes/CAGED-NOTES_Em.svg",
    "visuelles-cartes/CAGED-NOTES_Em7.svg",
    "visuelles-cartes/CAGED-NOTES_Emaj7.svg",
    "visuelles-cartes/CAGED-NOTES_Esus2.svg",
    "visuelles-cartes/CAGED-NOTES_Esus4.svg",
    "visuelles-cartes/CAGED-INTERVALLES_D.svg",
    "visuelles-cartes/CAGED-INTERVALLES_D7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Dm.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Dm7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Dmaj7.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Dsus2.svg",
    "visuelles-cartes/CAGED-INTERVALLES_Dsus4.svg",
    "visuelles-cartes/CAGED-NOTES_D.svg",
    "visuelles-cartes/CAGED-NOTES_D7.svg",
    "visuelles-cartes/CAGED-NOTES_Dm.svg",
    "visuelles-cartes/CAGED-NOTES_Dm7.svg",
    "visuelles-cartes/CAGED-NOTES_Dmaj7.svg",
    "visuelles-cartes/CAGED-NOTES_Dsus2.svg",
    "visuelles-cartes/CAGED-NOTES_Dsus4.svg"] }];

  // Même logique que HowTo : une seule catégorie affichée selon la vision
  const cats = [allCats[vision === "caged" ? 1 : 0]];

  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Le deck complet</h2>
        </div>
        <div className="cats-grid cats-grid--single">
          {cats.map((c, i) =>
          <CatCard c={c} color={c.color} key={i} />
          )}
        </div>
      </div>
    </section>);

}

/* ============== PREUVE SOCIALE ============== */
function SocialProof() {
  const t = [
  { q: "J'ai composé plus en 2 semaines avec ce deck que pendant les 6 derniers mois à noodler tout seul. Je sais pas pourquoi ça marche, ça marche.", who: "Marc", initial: "M", age: 31 },
  { q: "Je connaissais la théorie par cœur. Le deck m'a forcé à arrêter de réfléchir et à jouer. Première vraie chanson finie depuis 2 ans.", who: "Laura", initial: "L", age: 28 },
  { q: "Le format physique change tout. Pas de scroll, pas de notif, pas d'onglet. Tu piochesˌ tu joues. C'est con. C'est génial.", who: "Adrien", initial: "A", age: 35 }];

  return (
    <section className="section section--alt" id="preuve">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Ils tournaient en rond.<br />Ils ont décroché.</h2>
        </div>
        <div className="testimonials">
          {t.map((v, i) =>
          <article className="verbatim" key={i}>
              <span className="verbatim__qmark">"</span>
              <p className="verbatim__quote">{v.q}</p>
              <div className="verbatim__author">
                <span className="verbatim__avatar">{v.initial}.</span>
                <div>
                  <div className="verbatim__name">{v.who[0]}. — {v.age} ans</div>
                  <div className="verbatim__src">Guitariste, Reddit</div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}

/* ============== OBJECTION ============== */
function Objection() {
  return (
    <section className="section" id="objection">
      <div className="container">
        <div className="objection-grid">
          <div>
            <h2 className="h-section">On adresse l'objection qui tue tout.</h2>
            <p className="body body--lg" style={{ marginTop: 18, maxWidth: "40ch" }}>La question que tout le monde se pose avant de payer 19,10 €. Pas de langue de bois.</p>
          </div>
          <div className="qa">
            <div className="qa__row qa__row--q">
              <div className="qa__badge">Q</div>
              <div className="qa__content">
                <p className="qa__q">"Ça va finir dans un tiroir, ce truc ?"</p>
              </div>
            </div>
            <div className="qa__row qa__row--a">
              <div className="qa__badge">R</div>
              <div className="qa__content">
                <p className="qa__a">Non, parce que tu ne le ranges pas. <b>Tu le poses sur ton ampli.</b> Chaque session, tu piochesˌ une carte avant même de brancher. C'est un rituel de 30 secondes — pas une méthode à étudier.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

/* ============== POURQUOI GUITAR FLOW ============== */
function WhySection() {
  const pillars = [
    {
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
      title: "Action > Réflexion",
      desc: "Ton oreille est plus intelligente que ton cerveau. Joue d'abord, analyse ensuite.",
    },
    {
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><line x1="4.5" y1="7" x2="4.5" y2="7.01"/></svg>,
      title: "On passe assez de temps sur nos écrans.",
      desc: "La guitare, c'est tes mains, tes oreilles, et rien d'autre.",
    },
    {
      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
      title: "Si tu ne t'amuses pas, c'est que tu n'es pas là.",
      desc: "Les meilleures sensations arrivent quand tu lâches prise. Vise l'instant présent.",
    },
  ];

  return (
    <section className="section section--alt why" id="why">
      <div className="container">
        <div className="section__head">
          <h2 className="h-section">Pourquoi Guitar Flow ?</h2>
        </div>
        <div className="why-body">
          <p className="body body--lg why-para">J'ai d'abord créé Guitar Flow pour un usage personnel. Ça fait +10 ans que je joue, j'adore la guitare et la musique. C'est une version plus fun de la méditation. Parfois, je suis frustré de ne pas trouver quoi jouer et je tourne en rond. On passe tous par là : des tonnes de bouts de morceau et tout finit par se ressembler.</p>
          <p className="body body--lg why-para">Naturellement, j'ai voulu contourner cette paralysie du choix. La solution : les avoir tous en même temps et n'en tirer qu'un à la fois. La créativité par la contrainte. Des notes sont devenues des schémas et des papiers, puis ce deck de cartes. Maintenant, ce sont des dizaines d'idées à portée de main, et plus encore de combinaisons disponibles.</p>
        </div>
        <div className="why-philosophy">
          <h3 className="why-philosophy__title">Ma philosophie est simple :</h3>
          <div className="why-pillars">
            {pillars.map((p, i) =>
              <article className="why-pillar" key={i}>
                <span className="why-pillar__icon" aria-hidden="true">{p.icon}</span>
                <div className="why-pillar__content">
                  <strong className="why-pillar__title">{p.title}</strong>
                  <p className="why-pillar__desc">{p.desc}</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== CTA FINAL ============== */
function FinalCTA({ bg = "dark" }) {
  return (
    <section className={"cta cta--" + bg} id="cta">
      <div className="container cta__inner">
        <h2 className="cta__title">Tire une carte et kiffe.</h2>
        <p className="cta__sub">Pas de méthode miracle. Pas de promesses démesurées. Juste un paquet de cartes pour faire de tes sessions guitare de vrais moments de découvertes.</p>
        <div className="cta__form">
          <EmailField variant={bg} location="cta" />
        </div>
        <p className="cta__price">
          <span className="cta__price-pill">19,10 €</span>
          <span className="cta__price-note">Moins cher qu'un livre de théorie qui finira dans ton placard.</span>
        </p>
      </div>
    </section>);

}

/* ============== FOOTER ============== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <a href="#top" className="logo">Guitar Flow<span className="logo__sq" aria-hidden="true"></span></a>
        </div>
        <div className="footer__right">
          {/* <a href="Blog.html">Blog</a> */}
          <a href="mailto:remibekka@gmail.com">Contact</a>
          <a href="/mentions-legales/">Mentions légales</a>
          <a href="/confidentialite/">Confidentialité</a>
          <span>From Lyon with love 🎸❤️</span>
        </div>
      </div>
    </footer>);

}

window.Nav = Nav;
window.Hero = Hero;
window.Problem = Problem;
window.HowTo = HowTo;
window.Categories = Categories;
window.SocialProof = SocialProof;
window.Objection = Objection;
window.WhySection = WhySection;
window.FinalCTA = FinalCTA;
window.Footer = Footer;












