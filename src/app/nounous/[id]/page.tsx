"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const profiles: Record<string, { name: string; initials: string; district: string; rate: number; rating: string; reviews: number; experience: string; bio: string; skills: string[]; languages: string[]; tone: string; available: boolean }> = {
  "1": { name: "Mariam A.", initials: "MA", district: "Cadjèhoun", rate: 1800, rating: "4,9", reviews: 12, experience: "6 ans d’expérience", bio: "J’aime accompagner les enfants dans leurs découvertes du quotidien. Patiente et à l’écoute, je veille à ce que chaque enfant se sente en confiance, en sécurité et encouragé à grandir à son rythme.", skills: ["Soins du nourrisson", "Premiers secours"], languages: ["Français", "Fon"], tone: "rose", available: true },
  "2": { name: "Grace H.", initials: "GH", district: "Haie Vive", rate: 2200, rating: "5,0", reviews: 8, experience: "4 ans d’expérience", bio: "J’accompagne les familles avec douceur et bonne humeur. J’aime proposer des activités créatives et aider les enfants à prendre confiance dans leurs apprentissages.", skills: ["Aide aux devoirs", "Éveil de l’enfant"], languages: ["Français", "Anglais"], tone: "gold", available: true },
  "3": { name: "Aïcha S.", initials: "AS", district: "Fidjrossè", rate: 1500, rating: "4,8", reviews: 16, experience: "8 ans d’expérience", bio: "Forte de plusieurs années auprès de jeunes enfants, je privilégie la patience, les jeux adaptés à leur âge et une bonne communication avec les parents.", skills: ["Cuisine béninoise", "Soins du nourrisson"], languages: ["Français", "Fon", "Yoruba"], tone: "green", available: false },
  "4": { name: "Clarisse D.", initials: "CD", district: "Akpakpa", rate: 1700, rating: "4,9", reviews: 6, experience: "5 ans d’expérience", bio: "Attentionnée et organisée, je propose un cadre rassurant où les enfants peuvent apprendre, jouer et s’épanouir en toute sécurité.", skills: ["Éveil de l’enfant", "Premiers secours"], languages: ["Français", "Fon"], tone: "blue", available: true },
  "5": { name: "Estelle K.", initials: "EK", district: "Cadjèhoun", rate: 2000, rating: "4,7", reviews: 9, experience: "3 ans d’expérience", bio: "Je prends plaisir à partager des moments de lecture, de cuisine et de jeu. Je m’adapte aux habitudes de chaque famille et reste attentive aux besoins des enfants.", skills: ["Aide aux devoirs", "Cuisine béninoise"], languages: ["Français", "Yoruba"], tone: "peach", available: true },
  "6": { name: "Rosine T.", initials: "RT", district: "Haie Vive", rate: 1600, rating: "4,8", reviews: 11, experience: "7 ans d’expérience", bio: "J’ai à cœur d’offrir une présence bienveillante et fiable. Les activités d’éveil et les soins du quotidien font partie de mon expérience.", skills: ["Soins du nourrisson", "Éveil de l’enfant"], languages: ["Français", "Fon", "Anglais"], tone: "lilac", available: false },
};

export default function NannyProfilePage() {
  const params = useParams<{ id: string }>();
  const profile = profiles[params.id] ?? profiles["1"];

  return (
    <main className="profile-page">
      <header className="directory__topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><nav className="directory__nav"><Link className="directory__nav-link" href="/nounous">← Retour à la recherche</Link><Link className="directory__join" href="/connexion">Se connecter <span>↗</span></Link></nav></header>
      <div className="profile-breadcrumb"><Link href="/">Accueil</Link><span>/</span><Link href="/nounous">Nounous à Cotonou</Link><span>/</span><strong>{profile.name}</strong></div>
      <section className="profile-hero">
        <div className={`profile-portrait nanny-card__portrait--${profile.tone}`}><div className="profile-portrait__circle">{profile.initials}</div><span className="profile-portrait__verified">✓ Profil vérifié</span></div>
        <div className="profile-hero__details"><p className="directory__eyebrow"><span /> PROFIL NOUNOU</p><div className="profile-title-row"><div><h1>{profile.name}</h1><p className="nanny-card__place"><span>⌖</span> {profile.district}, Cotonou</p></div><span className="profile-rating">★ <strong>{profile.rating}</strong> <small>({profile.reviews} avis)</small></span></div><p className="profile-experience">{profile.experience} <span>·</span> {profile.available ? "Disponible" : "Bientôt disponible"}</p><p className="profile-bio">{profile.bio}</p><div className="profile-cta"><Link className="button button--primary" href={`/nounous/${params.id}/essai`}>Demander un essai <span aria-hidden="true">→</span></Link><p>Essai de 2 à 3 jours pour faire connaissance</p></div></div>
      </section>
      <section className="profile-video"><div className="profile-video__preview"><span className="profile-video__play" aria-hidden="true">▶</span><div><strong>La présentation de {profile.name.split(" ")[0]}</strong><small>Une minute pour faire connaissance</small></div><span className="profile-video__duration">1:00</span></div><p>La vidéo de présentation sera ajoutée lorsque {profile.name.split(" ")[0]} aura terminé son profil.</p></section>
      <div className="profile-sections">
        <section className="profile-panel"><p className="results__eyebrow">EN QUELQUES MOTS</p><h2>Une présence attentive,<br /><em>au rythme de votre famille.</em></h2><p className="profile-panel__copy">Chaque enfant est différent. Échangez avec {profile.name.split(" ")[0]} pour parler de vos habitudes, de vos attentes et du quotidien de votre famille.</p><div className="profile-certificate"><span>✓</span><div><strong>Nounou certifiée</strong><small>Identité et références en cours de vérification</small></div></div></section>
        <section className="profile-panel profile-panel--compact"><div><p className="results__eyebrow">COMPÉTENCES</p><h2>Ce qu’elle aime faire</h2><div className="profile-tags">{profile.skills.map((skill) => <span key={skill}>✳ &nbsp;{skill}</span>)}</div></div><div className="profile-panel__divider" /><div><p className="results__eyebrow">LANGUES</p><h2>Pour mieux se comprendre</h2><div className="profile-tags profile-tags--languages">{profile.languages.map((language) => <span key={language}>{language}</span>)}</div></div></section>
      </div>
      <section className="profile-reviews"><div><p className="results__eyebrow">AVIS DES FAMILLES</p><h2>La confiance se construit <em>ensemble.</em></h2></div><article className="review-card"><div className="review-card__top"><span className="review-card__stars">★★★★★</span><span>Parent vérifié</span></div><p>« Une personne douce et ponctuelle. Notre enfant était heureux de la retrouver et nous avons pu échanger facilement après chaque journée. »</p><footer><strong>Une famille de Cotonou</strong><span>Mission terminée</span></footer></article></section>
      <footer className="directory__footer"><span>Un lien précieux, tout près de chez vous.</span><Link href="/nounous">Découvrir d’autres profils →</Link></footer>
    </main>
  );
}
