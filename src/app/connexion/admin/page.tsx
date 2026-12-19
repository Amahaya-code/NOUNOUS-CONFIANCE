"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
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
        body: JSON.stringify({ identifier: values.get("identifier"), password: values.get("password"), requiredRole: "ADMIN" }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Connexion administrateur impossible.");
        return;
      }
      router.replace("/admin");
    } catch {
      setError("Le serveur ne répond pas. Réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page">
      <header className="account-topbar"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><Link className="admin-login-back" href="/connexion">← Retour à la connexion</Link></header>
      <section className="admin-login-card"><div className="admin-login-symbol">K</div><p className="results__eyebrow">ACCÈS RÉSERVÉ</p><h1>Administration</h1><p className="admin-login-intro">Connectez-vous avec le compte auquel le rôle administrateur a été attribué.</p><form className="account-form" onSubmit={handleSubmit}><label>E-mail ou téléphone<input name="identifier" autoComplete="username" placeholder="Identifiant administrateur" required /></label><label>Mot de passe<input name="password" type="password" autoComplete="current-password" placeholder="Votre mot de passe" required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="account-submit" type="submit" disabled={loading}>{loading ? "Connexion…" : "Se connecter à l’administration"}<span>→</span></button></form><p className="admin-login-security"><span>▣</span> Espace réservé aux comptes ayant le rôle ADMIN.</p><Link className="admin-login-home" href="/">Retour à l’accueil</Link></section>
    </main>
  );
}
