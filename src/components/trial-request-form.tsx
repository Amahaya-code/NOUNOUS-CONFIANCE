"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DEMO_TRIALS_KEY, type DemoTrial } from "@/lib/demo-trials";

const demoNannies: Record<string, { name: string; initials: string; district: string; rate: number; certified: boolean }> = {
  "1": { name: "Mariam A.", initials: "MA", district: "Cadjèhoun", rate: 1800, certified: true },
  "2": { name: "Grace H.", initials: "GH", district: "Haie Vive", rate: 2200, certified: true },
  "3": { name: "Aïcha S.", initials: "AS", district: "Fidjrossè", rate: 1500, certified: true },
  "4": { name: "Clarisse D.", initials: "CD", district: "Akpakpa", rate: 1700, certified: true },
  "5": { name: "Estelle K.", initials: "EK", district: "Cadjèhoun", rate: 2000, certified: true },
  "6": { name: "Rosine T.", initials: "RT", district: "Haie Vive", rate: 1600, certified: true },
};

export function TrialRequestForm({ nannyId }: { nannyId: string }) {
  const router = useRouter();
  const nanny = demoNannies[nannyId] ?? demoNannies["1"];
  const [duration, setDuration] = useState<2 | 3>(2);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const values = new FormData(event.currentTarget);
      const trial: DemoTrial = {
        id: crypto.randomUUID(),
        nannyId,
        nannyName: nanny.name,
        nannyInitials: nanny.initials,
        district: nanny.district,
        hourlyRate: nanny.rate,
        durationDays: duration,
        startDate: String(values.get("startDate")),
        hoursPerDay: String(values.get("hoursPerDay")),
        careDistrict: String(values.get("careDistrict")).trim(),
        children: String(values.get("children")).trim(),
        message: String(values.get("message") ?? "").trim(),
        status: "REQUESTED",
        createdAt: new Date().toISOString(),
      };
      const existing = JSON.parse(localStorage.getItem(DEMO_TRIALS_KEY) ?? "[]") as DemoTrial[];
      localStorage.setItem(DEMO_TRIALS_KEY, JSON.stringify([trial, ...existing]));
      router.push(`/compte/demandes/${trial.id}/confirmation`);
    } catch {
      setError("La demande n’a pas pu être enregistrée. Réessaie.");
    }
  }

  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

  return (
    <main className="trial-page">
      <header className="trial-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link href={`/nounous/${nannyId}`} className="trial-back">← Retour au profil</Link></header>
      <div className="trial-layout">
        <section className="trial-form-card">
          <p className="directory__eyebrow"><span /> PREMIÈRE RENCONTRE</p>
          <h1>Demander un essai</h1>
          <div className="trial-nanny"><span className="trial-nanny__avatar">{nanny.initials}</span><span><strong>{nanny.name}</strong><small>{nanny.district} · {nanny.rate.toLocaleString("fr-FR")} FCFA/h · {nanny.certified ? "Certifiée" : "Profil vérifié"}</small></span></div>
          <form className="trial-form" onSubmit={submit}>
            <fieldset className="trial-duration"><legend>Durée de l’essai</legend><div>{([2, 3] as const).map((days) => <button key={days} type="button" className={duration === days ? "is-selected" : ""} aria-pressed={duration === days} onClick={() => setDuration(days)}>{days} jours</button>)}</div></fieldset>
            <div className="trial-form__row"><label>Date de début<input type="date" name="startDate" min={minDate} required /></label><label>Heures par jour<input name="hoursPerDay" placeholder="Ex. 8 h à 17 h" required /></label></div>
            <label>Quartier de garde<input name="careDistrict" placeholder="Votre quartier" required /></label>
            <label>Nombre d’enfants et âges<input name="children" placeholder="Ex. 2 enfants : 6 mois et 3 ans" required /></label>
            <label>Message à la nounou <span>(facultatif)</span><textarea name="message" rows={3} placeholder="Habitudes de l’enfant, repas, consignes…" /></label>
            <div className="trial-price"><strong>Tarif horaire : {nanny.rate.toLocaleString("fr-FR")} FCFA/h</strong><p>Le tarif total sera confirmé avec la nounou. Paiement par Mobile Money, confirmé par notre équipe.</p><small>Si la nounou ne convient pas, demande un remplacement gratuit à l’équipe Kankpe.</small></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="trial-submit" type="submit">Envoyer la demande <span>→</span></button>
          </form>
        </section>
        <aside className="trial-side-note"><span>♡</span><h2>Un essai pour<br /><em>faire connaissance.</em></h2><p>Deux ou trois jours pour découvrir le quotidien ensemble, échanger et décider sereinement de la suite.</p><Link href={`/nounous/${nannyId}`}>Revoir le profil →</Link></aside>
      </div>
    </main>
  );
}
