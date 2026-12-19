"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DEMO_TRIALS_KEY, type DemoTrial } from "@/lib/demo-trials";

const statusLabels: Record<DemoTrial["status"], string> = { REQUESTED: "Demande envoyée", ACCEPTED: "Acceptée", COMPLETED: "Essai terminé", CANCELLED: "Annulée" };

export default function ParentRequestsPage() {
  const [trials, setTrials] = useState<DemoTrial[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTrials(JSON.parse(localStorage.getItem(DEMO_TRIALS_KEY) ?? "[]") as DemoTrial[]);
    setLoaded(true);
  }, []);

  function save(next: DemoTrial[]) {
    setTrials(next);
    localStorage.setItem(DEMO_TRIALS_KEY, JSON.stringify(next));
  }

  return (
    <main className="parent-requests">
      <header className="trial-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link href="/compte" className="trial-back">← Mon compte</Link></header>
      <section className="parent-requests__content"><p className="directory__eyebrow"><span /> ESPACE FAMILLE</p><div className="parent-requests__heading"><div><h1>Mes demandes</h1><p>Suivez vos essais et retrouvez les avis à laisser après une mission.</p></div><Link href="/nounous">Trouver une nounou →</Link></div>
        {!loaded ? <p>Chargement…</p> : trials.length === 0 ? <div className="requests-empty"><span>♡</span><h2>Aucune demande pour le moment</h2><p>Choisis une nounou pour organiser un essai de deux ou trois jours.</p><Link href="/nounous" className="trial-submit">Découvrir les profils <span>→</span></Link></div> : <div className="request-list">{trials.map((trial) => <article className="request-card" key={trial.id}><div className="request-card__head"><span className="trial-nanny__avatar">{trial.nannyInitials}</span><div><p className="request-card__eyebrow">ESSAI · {trial.durationDays} JOURS</p><h2>{trial.nannyName}</h2><small>{trial.district}, Cotonou</small></div><span className={`request-status request-status--${trial.status.toLowerCase()}`}>{statusLabels[trial.status]}</span></div><div className="request-card__details"><span>Début <strong>{new Date(`${trial.startDate}T12:00:00`).toLocaleDateString("fr-FR")}</strong></span><span>Quartier de garde <strong>{trial.careDistrict}</strong></span><span>Heures <strong>{trial.hoursPerDay}</strong></span></div>
          {trial.rating ? <div className="request-card__review"><span>{"★".repeat(trial.rating)}{"☆".repeat(5 - trial.rating)}</span><p>{trial.review || "Avis publié"}</p><small>{trial.regularCare ? "Vous souhaitez poursuivre en garde régulière." : "Vous cherchez une autre nounou."}</small></div> : trial.status === "COMPLETED" ? <Link className="request-card__review-link" href={`/compte/demandes/${trial.id}/avis`}>Donner mon avis après l’essai →</Link> : trial.status !== "CANCELLED" ? <div className="request-card__actions"><p>Après l’essai, indique qu’il est terminé pour publier ton avis.</p><button type="button" onClick={() => save(trials.map((item) => item.id === trial.id ? { ...item, status: "COMPLETED" } : item))}>L’essai est terminé</button></div> : null}</article>)}</div>}
      </section>
    </main>
  );
}
