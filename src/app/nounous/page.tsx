"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Nanny = {
  id: number;
  name: string;
  district: string;
  rate: number;
  rating: number;
  reviews: number;
  experience: string;
  languages: string[];
  skills: string[];
  initials: string;
  tone: string;
  available: boolean;
};

const nannies: Nanny[] = [
  { id: 1, name: "Mariam A.", district: "Cadjèhoun", rate: 1800, rating: 4.9, reviews: 12, experience: "6 ans d’expérience", languages: ["Français", "Fon"], skills: ["Nourrissons", "Premiers secours"], initials: "MA", tone: "rose", available: true },
  { id: 2, name: "Grace H.", district: "Haie Vive", rate: 2200, rating: 5.0, reviews: 8, experience: "4 ans d’expérience", languages: ["Français", "Anglais"], skills: ["Aide aux devoirs", "Éveil"], initials: "GH", tone: "gold", available: true },
  { id: 3, name: "Aïcha S.", district: "Fidjrossè", rate: 1500, rating: 4.8, reviews: 16, experience: "8 ans d’expérience", languages: ["Français", "Fon", "Yoruba"], skills: ["Cuisine béninoise", "Nourrissons"], initials: "AS", tone: "green", available: false },
  { id: 4, name: "Clarisse D.", district: "Akpakpa", rate: 1700, rating: 4.9, reviews: 6, experience: "5 ans d’expérience", languages: ["Français", "Fon"], skills: ["Éveil", "Premiers secours"], initials: "CD", tone: "blue", available: true },
  { id: 5, name: "Estelle K.", district: "Cadjèhoun", rate: 2000, rating: 4.7, reviews: 9, experience: "3 ans d’expérience", languages: ["Français", "Yoruba"], skills: ["Aide aux devoirs", "Cuisine béninoise"], initials: "EK", tone: "peach", available: true },
  { id: 6, name: "Rosine T.", district: "Haie Vive", rate: 1600, rating: 4.8, reviews: 11, experience: "7 ans d’expérience", languages: ["Français", "Fon", "Anglais"], skills: ["Nourrissons", "Éveil"], initials: "RT", tone: "lilac", available: false },
];

const districts = ["Tous les quartiers", "Cadjèhoun", "Haie Vive", "Fidjrossè", "Akpakpa"];
const skills = ["Toutes les compétences", "Nourrissons", "Cuisine béninoise", "Aide aux devoirs", "Premiers secours", "Éveil"];
const languages = ["Toutes les langues", "Français", "Fon", "Yoruba", "Anglais"];

export default function NanniesPage() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState(districts[0]);
  const [skill, setSkill] = useState(skills[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [maxRate, setMaxRate] = useState(3000);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");
  const [favorites, setFavorites] = useState<number[]>([]);

  const results = useMemo(() => nannies.filter((nanny) => {
    const matchesQuery = `${nanny.name} ${nanny.district} ${nanny.skills.join(" ")} ${nanny.languages.join(" ")}`.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr"));
    return matchesQuery
      && (district === districts[0] || nanny.district === district)
      && (skill === skills[0] || nanny.skills.includes(skill))
      && (language === languages[0] || nanny.languages.includes(language))
      && nanny.rate <= maxRate
      && (!availableOnly || nanny.available);
  }).sort((a, b) => sortBy === "rate-asc" ? a.rate - b.rate : sortBy === "rate-desc" ? b.rate - a.rate : sortBy === "rating" ? b.rating - a.rating : a.id - b.id), [query, district, skill, language, maxRate, availableOnly, sortBy]);

  function resetFilters() {
    setQuery("");
    setDistrict(districts[0]);
    setSkill(skills[0]);
    setLanguage(languages[0]);
    setMaxRate(3000);
    setAvailableOnly(false);
    setSortBy("recommended");
  }

  return (
    <main className="directory">
      <header className="directory__topbar">
        <Link className="brand" href="/" aria-label="Nounous Kankpe, accueil">
          <span className="brand__mark" aria-hidden="true">K</span>
          <span>Nounous <strong>Kankpe</strong></span>
        </Link>
        <nav className="directory__nav" aria-label="Navigation principale">
          <Link className="directory__nav-link directory__nav-link--active" href="/nounous">Trouver une nounou</Link>
          <Link className="directory__nav-link" href="/">Accueil</Link>
          <Link className="directory__nav-link" href="/connexion">Se connecter</Link>
          <Link className="directory__join" href="/inscription/nounou">Je suis nounou <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="directory__intro">
        <div>
          <p className="directory__eyebrow"><span /> DES RENCONTRES QUI COMPTENT</p>
          <h1>Trouvez la personne<br /><em>qui prendra soin</em> des vôtres.</h1>
          <p className="directory__lead">Découvrez des nounous de confiance à Cotonou, selon vos besoins et votre quartier.</p>
        </div>
        <div className="directory__intro-note"><span className="directory__note-icon">♡</span><span><strong>À votre rythme</strong><small>Parcourez, comparez, choisissez.</small></span></div>
      </section>

      <div className="directory__content">
        <aside className="filters" aria-label="Filtres de recherche">
          <div className="filters__heading"><div><span className="filters__overline">VOTRE RECHERCHE</span><h2>Affiner les résultats</h2></div><span className="filters__flower" aria-hidden="true">✳</span></div>

          <label className="filter-field">
            <span>Quartier</span>
            <select value={district} onChange={(event) => setDistrict(event.target.value)}>
              {districts.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <label className="filter-field">
            <span>Compétence recherchée</span>
            <select value={skill} onChange={(event) => setSkill(event.target.value)}>
              {skills.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <label className="filter-field">
            <span>Langue parlée</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              {languages.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <div className="filter-field filter-field--range">
            <div className="filter-field__range-label"><label htmlFor="rate-range">Budget horaire maximum</label><strong>{maxRate.toLocaleString("fr-FR")} <small>FCFA</small></strong></div>
            <input id="rate-range" type="range" min="1000" max="3000" step="100" value={maxRate} style={{ background: `linear-gradient(to right, var(--dir-green) 0%, var(--dir-green) ${((maxRate - 1000) / 2000) * 100}%, #dbe0d6 ${((maxRate - 1000) / 2000) * 100}%, #dbe0d6 100%)` }} onChange={(event) => setMaxRate(Number(event.target.value))} />
            <div className="filter-field__range-scale"><span>1 000 FCFA</span><span>3 000 FCFA</span></div>
          </div>

          <label className="availability-toggle">
            <span><strong>Disponible maintenant</strong><small>Voir les profils disponibles</small></span>
            <input type="checkbox" checked={availableOnly} onChange={(event) => setAvailableOnly(event.target.checked)} />
            <i aria-hidden="true" />
          </label>

          <button className="filters__reset" type="button" onClick={resetFilters}>Effacer les filtres</button>
          <p className="filters__hint"><span>✓</span> Chaque famille est unique. Prenez le temps de trouver la bonne personne.</p>
        </aside>

        <section className="results" aria-labelledby="results-title">
          <div className="results__topline">
            <div><p className="results__eyebrow">VOTRE SÉLECTION À COTONOU</p><h2 id="results-title">Des profils qui vous ressemblent<span>.</span></h2></div>
            <div className="results__count"><strong>{results.length.toString().padStart(2, "0")}</strong><span>nounous</span></div>
          </div>

          <label className="results-search">
            <span className="results-search__icon" aria-hidden="true">⌕</span>
            <input type="search" placeholder="Rechercher un prénom, un quartier..." value={query} onChange={(event) => setQuery(event.target.value)} />
            <span className="results-search__shortcut">COTONOU</span>
          </label>

          <div className="results__toolbar"><span>{results.length} profil{results.length > 1 ? "s" : ""} près de chez vous</span><label className="sort-control">Trier par <select aria-label="Trier les profils" value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="recommended">Recommandés</option><option value="rating">Meilleures notes</option><option value="rate-asc">Tarif croissant</option><option value="rate-desc">Tarif décroissant</option></select><span aria-hidden="true">⌄</span></label></div>

          {results.length > 0 ? (
            <div className="nanny-grid">
              {results.map((nanny) => (
                <article className="nanny-card" key={nanny.id}>
                  <div className={`nanny-card__portrait nanny-card__portrait--${nanny.tone}`}>
                    <div className="nanny-card__avatar">{nanny.initials}</div>
                    <span className="nanny-card__verified"><span aria-hidden="true">✓</span> Profil vérifié</span>
                    <button type="button" className={`nanny-card__save ${favorites.includes(nanny.id) ? "is-saved" : ""}`} aria-label={favorites.includes(nanny.id) ? `Retirer ${nanny.name} des favoris` : `Ajouter ${nanny.name} aux favoris`} aria-pressed={favorites.includes(nanny.id)} onClick={() => setFavorites((saved) => saved.includes(nanny.id) ? saved.filter((id) => id !== nanny.id) : [...saved, nanny.id])}>{favorites.includes(nanny.id) ? "♥" : "♡"}</button>
                  </div>
                  <div className="nanny-card__body">
                    <div className="nanny-card__title-row"><div><h3>{nanny.name}</h3><p className="nanny-card__place"><span aria-hidden="true">⌖</span> {nanny.district}, Cotonou</p></div><span className="nanny-card__rating">★ <strong>{nanny.rating.toFixed(1)}</strong> <small>({nanny.reviews})</small></span></div>
                    <p className="nanny-card__experience">{nanny.experience}</p>
                    <div className="nanny-card__tags">{nanny.skills.map((item) => <span key={item}>{item}</span>)}</div>
                    <div className="nanny-card__bottom"><span className="nanny-card__availability">{nanny.available ? <><i /> Disponible</> : <><i className="nanny-card__availability--busy" /> Bientôt disponible</>}</span><p><strong>{nanny.rate.toLocaleString("fr-FR")}</strong> <small>FCFA / h</small></p></div>
                    <Link className="nanny-card__contact" href={`/nounous/${nanny.id}`}>Voir le profil <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results"><span aria-hidden="true">✳</span><h3>Aucun profil pour cette recherche</h3><p>Essayez un autre quartier ou élargissez votre budget.</p><button type="button" onClick={resetFilters}>Réinitialiser les filtres</button></div>
          )}
        </section>
      </div>

      <footer className="directory__footer"><span>Un lien précieux, tout près de chez vous.</span><span>FAIT AVEC SOIN À COTONOU <i>✳</i></span></footer>
    </main>
  );
}
