# src

- `app/` -> les pages et l API
- `components/` -> éléments réutilisables, `ui/` suit shadcn
- `lib/` -> la logique (connexion, droits, offres, slugs)
- `i18n/` -> choix de la langue

## Ajouter un composant shadcn
- `npx shadcn@latest add button`

## Règle de sécurité
- Toute action serveur vérifie la session puis le droit avec `can(role, permission)`
