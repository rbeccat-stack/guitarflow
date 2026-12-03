/* Code de suivi HubSpot, partagé par toutes les pages (accueil via tracking.js,
   /cours, /mentions-legales, /confidentialite).

   Usage : <script src="/hubspot.js" data-portal="149861633" data-region="eu1" defer></script>

   Consentement (CNIL) : en mode opt-in, le script HubSpot ne pose aucun cookie
   avant l'accord, MAIS il envoie quand même une page vue anonyme
   (track-eu1.hubspot.com/__ptq.gif, nc=true). Pour qu'aucune mesure ne parte
   avant le choix du visiteur, on met le suivi en pause (doNotTrack) tant que
   le bandeau n'a pas reçu un « Accepter » pour la catégorie analytics, puis on
   le relance dès l'accord. Refus = le suivi reste coupé. */
(function () {
  var me = document.currentScript;
  var portal = (me && me.getAttribute("data-portal")) || "";
  var region = (me && me.getAttribute("data-region")) || "";
  if (!/^\d+$/.test(portal) || (region !== "na1" && region !== "eu1")) return;
  if (document.getElementById("hs-script-loader")) return;

  // Choix déjà enregistré par le bandeau HubSpot : __hs_cookie_cat_pref = "1:true,2:true,3:false"
  // (1 = analytics, 2 = publicité, 3 = fonctionnel).
  var pref = (document.cookie.match(/(?:^|;\s*)__hs_cookie_cat_pref=([^;]*)/) || [])[1] || "";
  var analyticsOk = /(?:^|[,_])1:true/.test(decodeURIComponent(pref));

  var _hsq = (window._hsq = window._hsq || []);
  var _hsp = (window._hsp = window._hsp || []);
  if (!analyticsOk) _hsq.push(["doNotTrack"]);

  _hsp.push(["addPrivacyConsentListener", function (consent) {
    var ok = consent && (consent.allowed || (consent.categories && consent.categories.analytics));
    if (ok && !analyticsOk) {
      analyticsOk = true;
      _hsq.push(["doNotTrack", { track: true }]);
      _hsq.push(["setPath", location.pathname + location.search]);
      _hsq.push(["trackPageView"]);
    }
  }]);

  var s = document.createElement("script");
  s.id = "hs-script-loader"; s.async = true; s.defer = true;
  s.src = "https://js" + (region === "eu1" ? "-eu1" : "") + ".hs-scripts.com/" + portal + ".js";
  document.head.appendChild(s);
})();
