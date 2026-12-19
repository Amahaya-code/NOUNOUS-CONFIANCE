"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type RegistrationFormProps = { role: "nanny" | "parent" };

const skills = ["Cuisine béninoise", "Soins du nourrisson", "Aide aux devoirs", "Premiers secours", "Éveil de l’enfant"];
const languages = ["Français", "Fon", "Yoruba", "Anglais"];

export function RegistrationForm({ role }: RegistrationFormProps) {
  const isNanny = role === "nanny";
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const values = new FormData(form);
    const email = String(values.get("email") ?? "").trim();
    const phone = String(values.get("phone") ?? "").trim();
    if (!email && !phone) {
      setError("Ajoutez un e-mail ou un numéro de téléphone pour créer votre compte.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: isNanny ? "NANNY" : "PARENT",
          name: values.get("name"),
          email: email || null,
          phone: phone || null,
          password: values.get("password"),
          district: values.get("district"),
          hourlyRate: values.get("rate"),
          bio: values.get("bio"),
          videoUrl: values.get("video"),
          skills: values.getAll("skills"),
          languages: values.getAll("languages"),
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Une erreur est survenue. Réessayez.");
        return;
      }
      router.push("/inscription/attente");
    } catch {
      setError("Le serveur ne répond pas. Vérifiez votre connexion puis réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="account-page">
      <header className="account-topbar">
        <Link className="brand" href="/"><span className="brand__mark">K</span><span>Nounous <strong>Kankpe</strong></span></Link>
        <Link className="account-topbar__link" href="/connexion">Déjà un compte ? <strong>Se connecter</strong></Link>
      </header>
      <div className="account-layout">
        <aside className={`account-aside ${isNanny ? "account-aside--nanny" : "account-aside--parent"}`}>
          <span className="account-aside__kicker">{isNanny ? "REJOIGNEZ LA COMMUNAUTÉ" : "UN BON DÉPART POUR VOTRE FAMILLE"}</span>
          <h1>{isNanny ? <>Votre savoir-faire<br /><em>mérite d’être vu.</em></> : <>La confiance<br /><em>commence ici.</em></>}</h1>
          <p>{isNanny ? "Présentez votre expérience aux familles de Cotonou et construisez de belles relations de confiance." : "Créez votre espace pour trouver une personne de confiance, près de chez vous."}</p>
          <div className="account-aside__promise"><span>✓</span><span>{isNanny ? "Un profil que vous gardez à jour" : "Des profils vérifiés avec attention"}</span></div>
          <div className="account-aside__ornament" aria-hidden="true">✳</div>
        </aside>
        <section className="account-form-panel">
          <div className="account-form-heading"><p className="account-form-heading__eyebrow">{isNanny ? "ESPACE NOUNOU" : "ESPACE FAMILLE"}</p><h2>{isNanny ? "Créer mon profil" : "Créer mon compte"}</h2><p>{isNanny ? "Quelques informations pour commencer votre inscription." : "Inscrivez-vous en quelques instants."}</p></div>

          <form className="account-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Nom complet<input name="name" autoComplete="name" placeholder="Ex. Mariam Ahouansou" required /></label>
                <label>Téléphone <span className="form-optional">(facultatif si e-mail renseigné)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+229 01 00 00 00 00" /></label>
              </div>
              <label>Adresse e-mail <span className="form-optional">(facultatif)</span><input name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" /></label>
              <label>Mot de passe<input name="password" type="password" autoComplete="new-password" minLength={8} placeholder="8 caractères minimum" required /></label>

              {isNanny && <>
                <div className="form-row">
                  <label>Quartier<select name="district" defaultValue="" required><option value="" disabled>Choisir un quartier</option><option>Cadjèhoun</option><option>Haie Vive</option><option>Fidjrossè</option><option>Akpakpa</option><option>Autre quartier de Cotonou</option></select></label>
                  <label>Tarif horaire<input name="rate" type="number" min="500" step="100" placeholder="Ex. 1 500 FCFA" required /></label>
                </div>
                <label>Quelques mots sur vous<textarea name="bio" rows={3} placeholder="Votre expérience, vos disponibilités, ce qui vous tient à cœur…" /></label>
                <fieldset className="choice-group"><legend>Vos compétences</legend><div className="choice-chips">{skills.map((item) => <label key={item}><input type="checkbox" name="skills" value={item} /><span>{item}</span></label>)}</div></fieldset>
                <fieldset className="choice-group"><legend>Langues parlées</legend><div className="choice-chips">{languages.map((item) => <label key={item}><input type="checkbox" name="languages" value={item} /><span>{item}</span></label>)}</div></fieldset>
                <label>Vidéo de présentation <span className="form-optional">(facultatif pour le moment)</span><input name="video" type="url" placeholder="Lien vers votre vidéo (YouTube, Vimeo…)" /></label>
              </>}

              <label className="terms-check"><input type="checkbox" required /><span>J’accepte les conditions d’utilisation et la politique de confidentialité.</span></label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="account-submit" type="submit" disabled={loading}>{loading ? "Création en cours…" : isNanny ? "Créer mon profil nounou" : "Créer mon compte"}<span>→</span></button>
          </form>

          <p className="account-switch">{isNanny ? "Vous êtes parent ?" : "Vous êtes nounou ?"} <Link href={isNanny ? "/inscription/parent" : "/inscription/nounou"}>Créer le bon compte</Link></p>
        </section>
      </div>
    </main>
  );
}
