"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";

type SessionUser = { role: "PARENT" | "NANNY" | "ADMIN" };

export function SiteHeader() {
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => response.ok ? response.json() : { user: null })
      .then((result) => { if (mounted) setUser(result.user); })
      .catch(() => { if (mounted) setUser(null); });
    return () => { mounted = false; };
  }, [pathname]);

  const homeActive = pathname === "/";
  const searchActive = pathname.startsWith("/nounous");
  const accountHref = user?.role === "ADMIN" ? "/admin" : user?.role === "NANNY" ? "/espace-nounou" : "/compte";
  const accountLabel = user?.role === "ADMIN" ? "Administration" : user ? "Mon espace" : "Se connecter";
  const showLogout = Boolean(user) && pathname !== "/admin";

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__brand" href="/" aria-label="Nounous Kankpe, accueil"><span className="site-header__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link>
        <nav className="site-header__nav" aria-label="Navigation principale">
          <Link className={searchActive ? "is-active" : ""} href="/nounous">Trouver une nounou</Link>
          <Link className={homeActive ? "is-active" : ""} href="/">Accueil</Link>
          <Link className={pathname === "/connexion" || pathname === "/connexion/admin" ? "is-active" : ""} href={user ? accountHref : "/connexion"}>{accountLabel}</Link>
          <Link className="site-header__nanny" href="/inscription/nounou">Je suis nounou <span aria-hidden="true">↗</span></Link>
          {showLogout && <LogoutButton />}
        </nav>
      </div>
    </header>
  );
}
