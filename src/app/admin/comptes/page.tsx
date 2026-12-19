"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Account = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  role: "PARENT" | "NANNY";
  createdAt: string;
  nannyProfile: { district: string; hourlyRate: number } | null;
};

export default function AdminAccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const loadAccounts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/accounts", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Impossible de charger les comptes.");
      setAccounts(result.accounts);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Erreur de chargement.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadAccounts(); }, [loadAccounts]);

  async function review(account: Account, status: "APPROVED" | "REJECTED") {
    const note = notes[account.id]?.trim() ?? "";
    if (status === "REJECTED" && note.length < 3) {
      setError(`Ajoute une note de refus pour ${account.name}.`);
      return;
    }
    setBusyId(account.id);
    setError("");
    try {
      const response = await fetch("/api/admin/accounts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: account.id, status, note }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "La décision n’a pas pu être enregistrée.");
      setAccounts((current) => current.filter(({ id }) => id !== account.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Erreur de validation.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <main className="admin-accounts">
      <header className="admin-accounts__top"><Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link><nav><Link href="/admin">← Tableau de bord</Link><Link href="/">Retour à l’accueil</Link></nav></header>
      <div className="admin-accounts__content"><p className="directory__eyebrow"><span /> CONTRÔLE DES ACCÈS</p><div className="admin-accounts__heading"><div><h1>Comptes à valider</h1><p>Les parents et les nounous doivent être approuvés avant d’accéder à leur espace.</p></div><div className="admin-accounts__count">{accounts.length.toString().padStart(2, "0")} <small>en attente</small></div></div>
        {error && <p className="admin-accounts__error" role="alert">{error}</p>}
        {loading ? <div className="admin-accounts__empty">Chargement des demandes…</div> : accounts.length === 0 ? <div className="admin-accounts__empty"><span>✓</span><h2>Aucun compte en attente</h2><p>Les nouvelles inscriptions apparaîtront ici.</p><button type="button" onClick={() => void loadAccounts()}>Actualiser</button></div> : <div className="admin-accounts__list">{accounts.map((account) => <article className="approval-card" key={account.id}><div className="approval-card__head"><span className={`approval-card__avatar approval-card__avatar--${account.role.toLowerCase()}`}>{account.name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><div className="approval-card__identity"><span className={`approval-role approval-role--${account.role.toLowerCase()}`}>{account.role === "PARENT" ? "Parent" : "Nounou"}</span><h2>{account.name}</h2><p>{account.email ?? account.phone}</p></div><time dateTime={account.createdAt}>{new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(account.createdAt))}</time></div>
            {account.role === "NANNY" && account.nannyProfile && <div className="approval-card__nanny"><span>Quartier <strong>{account.nannyProfile.district}</strong></span><span>Tarif horaire <strong>{account.nannyProfile.hourlyRate.toLocaleString("fr-FR")} FCFA</strong></span></div>}
            <label className="approval-card__note">Note administrateur <span>(requise en cas de refus)</span><textarea rows={2} value={notes[account.id] ?? ""} onChange={(event) => setNotes((current) => ({ ...current, [account.id]: event.target.value }))} placeholder="Motif du refus ou note de suivi…" /></label>
            <div className="approval-card__actions"><button type="button" className="approval-card__reject" disabled={busyId === account.id} onClick={() => void review(account, "REJECTED")}>Refuser</button><button type="button" className="approval-card__approve" disabled={busyId === account.id} onClick={() => void review(account, "APPROVED")}>{busyId === account.id ? "Enregistrement…" : "Approuver le compte"}<span>→</span></button></div>
          </article>)}</div>}
      </div>
    </main>
  );
}
