# Kubo

Espace de travail collaboratif. Next.js, TypeScript, Tailwind, Prisma, PostgreSQL.

## Démarrer
- Installer Node.js 20 ou plus
- `npm install`
- Copier `.env.example` -> `.env` et remplir (voir plus bas)
- `npm run db:push` -> crée les tables
- `npm run dev` -> http://localhost:3000

## Base de données (Neon)
- Créer un projet sur neon.tech
- Copier l'URL "pooled" -> `DATABASE_URL`
- Copier l'URL directe -> `DIRECT_URL`

## Connexion Google
- console.cloud.google.com -> nouveau projet
- Google Auth Platform -> remplir l'écran de consentement (type externe)
- Clients -> créer un client "Application Web"
- URI de redirection : `http://localhost:3000/api/auth/callback/google`
- Copier l'ID et le secret dans `.env`

## Connexion Discord
- discord.com/developers/applications -> New Application
- OAuth2 -> Redirects : `http://localhost:3000/api/auth/callback/discord`
- Copier Client ID et Client Secret dans `.env`

## Mise en ligne (Vercel)
- Pousser le code sur GitHub
- vercel.com -> Add New Project -> importer le dépôt
- Ajouter les variables de `.env`, avec `BETTER_AUTH_URL` = adresse du site
- Ajouter les mêmes adresses de redirection avec le domaine en ligne chez Google et Discord
- L'offre Hobby est réservée aux usages non commerciaux -> passer en Pro avant de vendre une offre

## Traductions (Crowdin)
- Créer un projet, langue source anglais, cible français
- Intégrations -> GitHub -> connecter le dépôt, `crowdin.yml` est lu automatiquement
- En ligne de commande : définir `CROWDIN_PROJECT_ID` et `CROWDIN_PERSONAL_TOKEN`

## Fichiers (Cloudflare R2)
- Pas encore branché, ce sera avec le module Drive
