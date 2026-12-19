"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { DEMO_TRIALS_KEY, type DemoTrial } from "@/lib/demo-trials";

export default function TrialConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const [trial, setTrial] = useState<DemoTrial | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const trials = JSON.parse(localStorage.getItem(DEMO_TRIALS_KEY) ?? "[]") as DemoTrial[];
    setTrial(trials.find((item) => item.id === id) ?? null);
    setLoaded(true);
  }, [id]);

  return (
    <main className="trial-confirm-page">
      <header className="trial-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link href="/compte/demandes" className="trial-back">Mes demandes</Link></header>
      {!loaded ? <p className="trial-confirm-loading">Chargement…</p> : !trial ? <section className="trial-confirm-empty"><h1>Demande introuvable</h1><p>Retourne à la recherche pour choisir une nounou.</p><Link href="/nounous" className="trial-submit">Retour à la recherche →</Link></section> : <section className="trial-confirm-card">
        <span className="trial-confirm-check">✓</span><p className="directory__eyebrow">DEMANDE ENREGISTRÉE</p><h1>Demande envoyée</h1><p className="trial-confirm-lead">Nous prévenons {trial.nannyName.split(" ")[0]} tout de suite.</p>
        <div className="trial-confirm-summary"><span className="trial-nanny__avatar">{trial.nannyInitials}</span><span><strong>{trial.nannyName}</strong><small>{trial.durationDays} jours · à partir du {new Date(`${trial.startDate}T12:00:00`).toLocaleDateString("fr-FR")}</small></span></div>
        <ol className="trial-confirm-steps"><li><span>1.</span><div><strong>La nounou répond</strong><small>Sous 24 heures</small></div></li><li><span>2.</span><div><strong>Vous payez l’essai</strong><small>Par Mobile Money, confirmé par notre équipe</small></div></li><li><span>3.</span><div><strong>L’essai commence</strong><small>À la date choisie, avec remplacement gratuit si besoin</small></div></li></ol>
        <Link href="/compte/demandes" className="trial-submit">Voir mes demandes <span>→</span></Link><Link href="/nounous" className="trial-outline-button">Retour à la recherche</Link>
      </section>}
    </main>
  );
}
