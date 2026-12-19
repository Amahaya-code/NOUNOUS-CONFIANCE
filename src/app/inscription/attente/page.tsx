import Link from "next/link";

export default function AccountWaitingPage() {
  return (
    <main className="approval-waiting">
      <Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link>
      <section className="approval-waiting__card"><span className="approval-waiting__icon">◷</span><p className="results__eyebrow">DEMANDE ENREGISTRÉE</p><h1>Votre compte est en attente de validation.</h1><p>L’équipe Kankpe vérifiera votre demande. Vous pourrez vous connecter et utiliser votre espace dès que l’administrateur aura approuvé le compte.</p><Link href="/">Retour à l’accueil <b>→</b></Link></section>
    </main>
  );
}
