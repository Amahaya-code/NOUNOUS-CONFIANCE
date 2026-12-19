import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";

export default async function ParentAccountPage() {
  const user = await requireRole("PARENT");

  return (
    <main className="account-dashboard">
      <header className="account-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><LogoutButton /></header>
      <section className="account-dashboard__welcome"><p className="directory__eyebrow"><span /> ESPACE FAMILLE</p><h1>Bonjour, {user.name.split(" ")[0]}.</h1><p>Votre espace pour trouver une personne de confiance près de chez vous.</p><Link className="button button--primary" href="/nounous">Découvrir les nounous <span>→</span></Link></section>
      <section className="account-dashboard__panel"><span className="account-dashboard__icon">♡</span><div><p className="results__eyebrow">VOTRE ESPACE EST PRÊT</p><h2>La prochaine étape ? Trouver la bonne rencontre.</h2><p>Parcourez les profils, comparez les expériences et contactez une nounou pour organiser un essai.</p><Link href="/nounous">Voir les profils disponibles →</Link><br /><Link href="/compte/demandes">Suivre mes demandes →</Link></div></section>
      <section className="account-dashboard__details"><h2>Mon compte</h2><dl><div><dt>Nom</dt><dd>{user.name}</dd></div><div><dt>E-mail</dt><dd>{user.email ?? "Non renseigné"}</dd></div><div><dt>Téléphone</dt><dd>{user.phone ?? "Non renseigné"}</dd></div></dl></section>
    </main>
  );
}
