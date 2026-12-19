import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LogoutButton } from "@/components/logout-button";

export default async function NannyDashboardPage() {
  const user = await requireRole("NANNY");
  const profile = await prisma.nannyProfile.findUnique({ where: { userId: user.id }, select: { district: true, hourlyRate: true, status: true, bio: true } });

  return (
    <main className="account-dashboard">
      <header className="account-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><LogoutButton /></header>
      <section className="account-dashboard__welcome"><p className="directory__eyebrow"><span /> ESPACE NOUNOU</p><h1>Bonjour, {user.name.split(" ")[0]}.</h1><p>Votre profil est le début d’une belle rencontre avec une famille.</p><span className={`profile-state profile-state--${profile?.status.toLowerCase() ?? "pending"}`}><i />{profile?.status === "APPROVED" ? "Profil validé" : profile?.status === "REJECTED" ? "Profil à compléter" : "Profil en attente de validation"}</span></section>
      <section className="account-dashboard__panel"><span className="account-dashboard__icon">✳</span><div><p className="results__eyebrow">MON PROFIL NOUNOU</p><h2>{profile?.district ?? "Quartier à renseigner"} · {profile?.hourlyRate ? `${profile.hourlyRate.toLocaleString("fr-FR")} FCFA / heure` : "Tarif à renseigner"}</h2><p>{profile?.bio || "Ajoutez une biographie pour aider les familles à mieux vous connaître."}</p><p className="account-dashboard__notice">La validation, les documents et les références seront suivis depuis cet espace au fur et à mesure de leur activation.</p></div></section>
      <section className="account-dashboard__details"><h2>Prochaines étapes</h2><ol className="nanny-steps"><li><span>01</span><div><strong>Compléter ma présentation</strong><small>Biographie, vidéo, compétences et langues.</small></div><b>Profil créé</b></li><li><span>02</span><div><strong>Préparer mes vérifications</strong><small>Identité, références et formation de base.</small></div><b>À venir</b></li><li><span>03</span><div><strong>Être visible auprès des familles</strong><small>Votre profil sera publié après validation.</small></div><b>En attente</b></li></ol></section>
    </main>
  );
}
