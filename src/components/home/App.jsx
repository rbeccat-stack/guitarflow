import { useState, useEffect } from "react";
import {
  Hero, Showcase_contraintes, Showcase_CAGED, HowTo, Categories, WhySection, FinalCTA,
} from "./sections.jsx";

/* Îlot React de la page d'accueil (src/pages/index.astro, client:load).
   Astro le rend en HTML au build, vision « défis » par défaut : c'est ce que
   lisent Google et les robots d'IA. Le navigateur l'hydrate ensuite.

   Les deux visions du site : les défis créatifs, ou le système CAGED.
   La structure ne change pas — seule la lecture qu'on en donne. */
const VISION_KEY = "gf:vision";

export default function App() {
  // Toujours « defis » au premier rendu, côté serveur comme côté client :
  // lire localStorage ici casserait l'hydratation (HTML ≠ premier rendu).
  const [vision, setVision] = useState("defis");
  const [ready, setReady] = useState(false);

  // Après hydratation : vision mémorisée (ou posée par ?vision= via tracking.js).
  useEffect(() => {
    let saved = "defis";
    try {
      saved = localStorage.getItem(VISION_KEY) === "caged" ? "caged" : "defis";
    } catch (e) {
      /* stockage bloqué : vision par défaut */
    }
    setVision(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.body.dataset.vision = vision;
    try {
      localStorage.setItem(VISION_KEY, vision);
    } catch (e) {
      /* navigation privée : la vision ne survit pas au reload, tant pis */
    }
    // Le <head> masque la page quand la vision mémorisée est CAGED, pour ne pas
    // montrer la version « défis » une fraction de seconde (voir Base.astro).
    document.documentElement.classList.remove("vision-pending");
  }, [vision, ready]);

  const setVisionTo = (v) => setVision(v === "caged" ? "caged" : "defis");

  return (
    <>
      <Hero density="breathing" cardStyle="illustrated" vision={vision} onSetVision={setVisionTo}/>
      {vision === "caged" ? <Showcase_CAGED/> : <Showcase_contraintes/>}
      <HowTo vision={vision}/>
      <Categories vision={vision}/>
      <WhySection/>
      <FinalCTA bg="dark"/>
    </>
  );
}
