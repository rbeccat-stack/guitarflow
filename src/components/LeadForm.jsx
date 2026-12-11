import { EmailField } from "./home/sections.jsx";

/* Encadré d'inscription réutilisable hors de l'accueil (blog…).
   Même envoi HubSpot que le hero et le CTA final (buildLeadRequest) : seule
   la valeur `location` change, pour savoir d'où vient chaque inscription. */
export default function LeadForm({ location = "article", title, text }) {
  return (
    <aside className="leadbox" aria-labelledby={"leadbox-title-" + location}>
      <p className="leadbox__eyebrow">// Guitar Flow</p>
      <h2 className="leadbox__title" id={"leadbox-title-" + location}>{title}</h2>
      {text && <p className="leadbox__text">{text}</p>}
      <div className="leadbox__form">
        <EmailField variant="light" location={location}/>
      </div>
    </aside>
  );
}
