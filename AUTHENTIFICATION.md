# Authentification — mise en route

L’inscription parent/nounou, la connexion par e-mail ou téléphone, la session HTTP-only, la déconnexion et la protection des espaces sont maintenant préparées dans l’application. Les mots de passe sont dérivés avec scrypt et les jetons de session stockés en base sont hachés.

## Prérequis MySQL (WAMP) : moteur InnoDB

Le MySQL de WAMP crée les tables en **MyISAM** par défaut. MyISAM ignore les clés étrangères et les transactions : Prisma détecte alors une dérive permanente et génère à chaque `migrate dev` une migration qui supprime des index et recrée les mêmes clés étrangères. Le serveur doit donc utiliser InnoDB, dans `C:\wamp64\bin\mysql\mysql9.1.0\my.ini` (section `[wampmysqld64]`) :

```ini
default_storage_engine=InnoDB
```

Redémarre ensuite MySQL depuis WAMP. L’historique des migrations a été repris en une seule migration de base (`20261218000000_init`) qui crée le schéma complet avec ses clés étrangères.

## Appliquer le schéma

Après avoir installé les dépendances et démarré MySQL avec la base `nounous_kankpe` :

```powershell
npm install
npm run db:migrate -- --name auth_sessions
npm run db:seed
npm run dev
```

La migration rend l’e-mail facultatif, impose l’unicité du téléphone lorsqu’il est fourni, ajoute les sessions et le statut de validation des comptes. Les comptes parent et nounou commencent en `PENDING` et ne reçoivent pas de session avant approbation admin. La migration place aussi les comptes existants en attente afin qu’ils soient examinés. Les administrateurs restent autorisés à se connecter pour traiter la file.

## Créer le premier administrateur

L’inscription publique ne permet pas de choisir le rôle admin. Crée d’abord un compte, puis attribue-lui ce rôle depuis MySQL, en remplaçant l’adresse par celle du compte :

```sql
UPDATE `User` SET `role` = 'ADMIN' WHERE `email` = 'admin@example.com';
```

La session existante prendra le nouveau rôle à la prochaine requête. L’espace admin est accessible sur `/admin`.

Les confirmations d’adresse e-mail, la récupération de mot de passe et l’édition du compte ne sont pas encore incluses. Les documents sensibles, les paiements et les profils publics restent à connecter aux fonctionnalités métier correspondantes.

## Validation parent/nounou

Pour appliquer le statut de validation ajouté ensuite au schéma :

```powershell
npm run db:migrate -- --name account_approval
npx prisma generate
```

L’administrateur se connecte sur `/connexion/admin`, puis ouvre **Comptes à valider** dans le tableau de bord. Les comptes parent et nounou existants sont également placés en attente par cette migration ; les comptes avec le rôle `ADMIN` gardent l’accès à l’administration.
