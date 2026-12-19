"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const values = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: values.get("identifier"), password: values.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Identifiant ou mot de passe incorrect.");
        return;
      }
      router.push(result.user.role === "ADMIN" ? "/admin" : result.user.role === "NANNY" ? "/espace-nounou" : "/compte");
    } catch {
      setError("Le serveur ne répond pas. Vérifiez votre connexion puis réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="account-page">
      <header className="account-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link className="account-topbar__link" href="/nounous">Explorer les profils <strong>→</strong></Link></header>
      <div className="login-wrap">
        <aside className="login-aside"><span className="account-aside__kicker">HEUREUX DE VOUS REVOIR</span><h1>Les belles<br />rencontres <em>continuent.</em></h1><p>Retrouvez votre espace famille ou votre profil nounou en toute simplicité.</p><div className="login-aside__mark">K</div></aside>
        <section className="login-card"><p className="account-form-heading__eyebrow">VOTRE ESPACE</p><h2>Se connecter</h2><p className="login-card__intro">Entrez votre téléphone ou votre adresse e-mail.</p>
          <form className="account-form" onSubmit={handleSubmit}><label>E-mail ou téléphone<input name="identifier" autoComplete="username" placeholder="vous@exemple.com ou +229…" required /></label><label>Mot de passe<input name="password" type="password" autoComplete="current-password" placeholder="Votre mot de passe" required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="account-submit" type="submit" disabled={loading}>{loading ? "Connexion…" : "Se connecter"}<span>→</span></button></form>
          <p className="account-switch">Nouveau sur Kankpe ? <Link href="/inscription/parent">Créer un compte parent</Link></p><p className="login-nanny-link"><Link href="/inscription/nounou">Rejoindre en tant que nounou <span>↗</span></Link></p><p className="login-admin-link"><Link href="/connexion/admin">Connexion administrateur <span>→</span></Link></p><p className="login-admin-link"><Link href="/">← Retour à l’accueil</Link></p>
        </section>
      </div>
    </main>
  );
}
