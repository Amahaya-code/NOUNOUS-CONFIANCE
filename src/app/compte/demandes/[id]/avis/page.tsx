"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { DEMO_TRIALS_KEY, type DemoTrial } from "@/lib/demo-trials";

export default function TrialReviewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [trial, setTrial] = useState<DemoTrial | null>(null);
  const [rating, setRating] = useState(5);
  const [regular, setRegular] = useState(true);

  useEffect(() => {
    const trials = JSON.parse(localStorage.getItem(DEMO_TRIALS_KEY) ?? "[]") as DemoTrial[];
    setTrial(trials.find((item) => item.id === id && item.status === "COMPLETED") ?? null);
  }, [id]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trial) return;
    const review = new FormData(event.currentTarget).get("review")?.toString().trim() ?? "";
    const trials = JSON.parse(localStorage.getItem(DEMO_TRIALS_KEY) ?? "[]") as DemoTrial[];
    const next = trials.map((item) => item.id === id ? { ...item, rating, review, regularCare: regular } : item);
    localStorage.setItem(DEMO_TRIALS_KEY, JSON.stringify(next));
    router.push("/compte/demandes");
  }

  if (!trial) return <main className="trial-review-page"><Link href="/compte/demandes" className="trial-back">← Retour à mes demandes</Link><section className="review-card-page"><h1>L’avis sera disponible après l’essai.</h1><p>Termine d’abord la mission depuis tes demandes.</p><Link href="/compte/demandes" className="trial-submit">Voir mes demandes →</Link></section></main>;

  return (
    <main className="trial-review-page"><header className="trial-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link href="/compte/demandes" className="trial-back">← Mes demandes</Link></header><form className="review-card-page" onSubmit={submit}>
      <p className="directory__eyebrow"><span /> APRÈS L’ESSAI</p><h1>Comment s’est passé l’essai ?</h1><div className="review-trial-nanny"><span className="trial-nanny__avatar">{trial.nannyInitials}</span><span><strong>{trial.nannyName}</strong><small>Essai du {new Date(`${trial.startDate}T12:00:00`).toLocaleDateString("fr-FR")}</small></span></div>
      <fieldset className="review-rating"><legend>Votre note</legend><div>{[1, 2, 3, 4, 5].map((star) => <button key={star} type="button" aria-label={`${star} étoile${star > 1 ? "s" : ""}`} aria-pressed={rating === star} className={star <= rating ? "is-active" : ""} onClick={() => setRating(star)}>★</button>)}</div></fieldset>
      <label className="review-comment">Votre avis<textarea name="review" rows={4} maxLength={1500} placeholder="Ponctualité, soin des enfants, communication…" /></label>
      <fieldset className="review-next"><legend>Et maintenant ?</legend><div><button type="button" className={regular ? "is-selected" : ""} aria-pressed={regular} onClick={() => setRegular(true)}>Garde régulière</button><button type="button" className={!regular ? "is-selected" : ""} aria-pressed={!regular} onClick={() => setRegular(false)}>Chercher une autre nounou</button></div></fieldset>
      <button className="trial-submit" type="submit">Publier mon avis <span>→</span></button>
    </form></main>
  );
}
