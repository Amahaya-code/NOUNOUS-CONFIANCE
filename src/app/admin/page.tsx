"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";

type ReviewStatus = "À examiner" | "Validé" | "À compléter";
type Applicant = { id: number; name: string; district: string; date: string; identity: ReviewStatus; references: ReviewStatus; training: ReviewStatus; status: "En attente" | "Validée" | "Refusée" };

const initialApplicants: Applicant[] = [
  { id: 1, name: "Mariam Ahouansou", district: "Cadjèhoun", date: "12 nov. 2026", identity: "Validé", references: "À examiner", training: "Validé", status: "En attente" },
  { id: 2, name: "Grace Hounkpatin", district: "Haie Vive", date: "11 nov. 2026", identity: "Validé", references: "Validé", training: "À examiner", status: "En attente" },
  { id: 3, name: "Clarisse Dossou", district: "Akpakpa", date: "10 nov. 2026", identity: "À examiner", references: "À compléter", training: "Validé", status: "En attente" },
  { id: 4, name: "Rosine Tchibozo", district: "Fidjrossè", date: "08 nov. 2026", identity: "Validé", references: "Validé", training: "Validé", status: "Validée" },
];

export default function AdminPage() {
  const [applicants, setApplicants] = useState(initialApplicants);
  const [filter, setFilter] = useState("Toutes");
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [reviewVisible, setReviewVisible] = useState(true);
  const visible = useMemo(() => filter === "Toutes" ? applicants : applicants.filter((item) => item.status === filter), [applicants, filter]);

  function updateStatus(id: number, status: Applicant["status"]) {
    setApplicants((current) => current.map((applicant) => applicant.id === id ? { ...applicant, status } : applicant));
  }

  return (
    <main className="admin-shell">
        <aside className="admin-sidebar"><Link className="brand admin-brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><p className="admin-sidebar__label">ESPACE GESTION</p><nav className="admin-menu"><Link className="admin-menu__item" href="/admin/comptes"><span>◉</span> Comptes à valider</Link><a className="admin-menu__item admin-menu__item--active" href="#dossiers"><span>▤</span> Dossiers nounous <b>3</b></a><a className="admin-menu__item" href="#verifications"><span>✓</span> Vérifications</a><a className="admin-menu__item" href="#paiements"><span>◉</span> Paiements</a><a className="admin-menu__item" href="#avis"><span>☆</span> Avis</a></nav><div className="admin-sidebar__bottom"><div className="admin-avatar">NK</div><span><strong>Équipe Kankpe</strong><small>Administrateur</small></span><Link href="/" aria-label="Retour à l’accueil">↗</Link></div></aside>
      <section className="admin-main" id="dossiers">
        <header className="admin-topbar"><span>Administration <b>/</b> Dossiers nounous</span><div><span className="admin-live-dot" /> Espace de gestion <span className="admin-topbar__date">Cotonou · Novembre 2026</span></div><LogoutButton /></header>
        <div className="admin-content"><div className="admin-heading"><div><p className="results__eyebrow">SUIVI DES PROFILS</p><h1>Bonjour, équipe Kankpe <span>✳</span></h1><p>Examinez les dossiers et accompagnez chaque nounou vers la certification.</p></div><button className="admin-export" type="button" onClick={() => window.print()}>↓ <span>Exporter la liste</span></button></div>
          <div className="admin-stats"><article><span className="admin-stat-icon admin-stat-icon--orange">◷</span><div><small>En attente</small><strong>{applicants.filter((item) => item.status === "En attente").length.toString().padStart(2, "0")}</strong><span>Dossiers à examiner</span></div></article><article><span className="admin-stat-icon admin-stat-icon--green">✓</span><div><small>Certifiées</small><strong>{applicants.filter((item) => item.status === "Validée").length.toString().padStart(2, "0")}</strong><span>Profils visibles</span></div></article><article><span className="admin-stat-icon admin-stat-icon--blue">⌁</span><div><small>À compléter</small><strong>{applicants.filter((item) => item.identity === "À compléter" || item.references === "À compléter" || item.training === "À compléter").length.toString().padStart(2, "0")}</strong><span>Pièces ou étapes manquantes</span></div></article></div>
          <section className="admin-table-panel"><div className="admin-table-heading"><div><h2>Profils à examiner</h2><p>Vérifiez les éléments du dossier avant de rendre le profil visible.</p></div><label>Afficher <select value={filter} onChange={(event) => setFilter(event.target.value)}><option>Toutes</option><option>En attente</option><option>Validée</option><option>Refusée</option></select></label></div>
            <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>NOUNOU</th><th>IDENTITÉ</th><th>RÉFÉRENCES</th><th>FORMATION</th><th>STATUT</th><th>ACTION</th></tr></thead><tbody>{visible.map((item) => <tr key={item.id}><td><div className="admin-person"><span>{item.name.split(" ").map((part) => part[0]).slice(0,2).join("")}</span><div><strong>{item.name}</strong><small>{item.district} · {item.date}</small></div></div></td><td><StatusPill status={item.identity} /></td><td><StatusPill status={item.references} /></td><td><StatusPill status={item.training} /></td><td><span className={`admin-status admin-status--${item.status === "Validée" ? "approved" : item.status === "Refusée" ? "rejected" : "pending"}`}>{item.status}</span></td><td><div className="admin-actions"><Link href={`/nounous/${item.id}`} aria-label={`Voir le profil de ${item.name}`}>Voir dossier ↗</Link>{item.status === "En attente" && <><button type="button" onClick={() => updateStatus(item.id, "Validée")} aria-label={`Valider ${item.name}`}>✓</button><button type="button" onClick={() => updateStatus(item.id, "Refusée")} aria-label={`Refuser ${item.name}`}>×</button></>}</div></td></tr>)}</tbody></table></div>
            {visible.length === 0 && <p className="admin-empty">Aucun dossier dans cette catégorie.</p>}
            <div className="admin-table-footer">Affichage de {visible.length} dossier{visible.length > 1 ? "s" : ""}<span>Les vérifications et décisions sont simulées dans cette maquette.</span></div>
          </section>
            <div className="admin-lower-grid">
              <section className="admin-subpanel" id="verifications"><div className="admin-subpanel__heading"><div><p className="results__eyebrow">ÉTAPES DE CONFIANCE</p><h2>Vérifications à suivre</h2></div><span>03</span></div><div className="admin-verification-row"><i className="admin-verification-row__icon">▣</i><div><strong>Pièce d’identité</strong><small>Document privé · accès admin</small></div><span className="admin-check admin-check--verified"><i />2 reçues</span></div><div className="admin-verification-row"><i className="admin-verification-row__icon">⌕</i><div><strong>Références</strong><small>Deux appels à effectuer</small></div><span className="admin-check"><i />À suivre</span></div><div className="admin-verification-row"><i className="admin-verification-row__icon">✳</i><div><strong>Formation de base</strong><small>Premiers secours, hygiène, éveil</small></div><span className="admin-check admin-check--verified"><i />2 reçues</span></div></section>
              <section className="admin-subpanel" id="paiements"><div className="admin-subpanel__heading"><div><p className="results__eyebrow">RÈGLEMENTS MANUELS</p><h2>Paiement à confirmer</h2></div><span>01</span></div><div className="admin-payment-row"><span className="admin-payment-row__icon">M</span><div><strong>Essai · Famille A.</strong><small>Mobile Money · Mariam A.</small></div><b>5 000 <small>FCFA</small></b></div><button className={`admin-payment-confirm ${paymentConfirmed ? "is-confirmed" : ""}`} type="button" onClick={() => setPaymentConfirmed((confirmed) => !confirmed)}>{paymentConfirmed ? "✓ Paiement confirmé" : "Confirmer le paiement reçu"}</button><p className="admin-subpanel__note">Cette action est simulée et ne déclenche aucun transfert.</p></section>
              <section className="admin-subpanel admin-subpanel--review" id="avis"><div className="admin-subpanel__heading"><div><p className="results__eyebrow">MODÉRATION</p><h2>Avis récents</h2></div><span>01</span></div>{reviewVisible ? <><div className="admin-review-stars">★★★★★ <small>5,0 · Mission terminée</small></div><blockquote>« Une personne douce et ponctuelle. Notre enfant était heureux de la retrouver. »</blockquote><div className="admin-review-footer"><span>Famille de Cotonou · il y a 2 jours</span><button type="button" onClick={() => setReviewVisible(false)}>Masquer cet avis</button></div></> : <p className="admin-subpanel__note">Cet avis est masqué dans cette maquette. <button className="admin-inline-button" type="button" onClick={() => setReviewVisible(true)}>Annuler</button></p>}</section>
            </div>
            <p className="admin-safety"><span>i</span> Les pièces d’identité et extraits de casier seront accessibles uniquement aux administrateurs dans la version connectée.</p>
        </div>
      </section>
    </main>
  );
}

function StatusPill({ status }: { status: ReviewStatus }) {
  const className = status === "Validé" ? "verified" : status === "À compléter" ? "missing" : "review";
  return <span className={`admin-check admin-check--${className}`}><i />{status}</span>;
}
