# Compta SYSCOHADA / US GAAP — application Windows

Cette version empaquette l'application HTML fournie dans une application de bureau Electron et prépare la compilation Windows via GitHub Actions.

## Générer le logiciel sur GitHub

1. Créez un dépôt GitHub et envoyez-y **tout le contenu** de ce dossier (y compris `.github/workflows/build-windows.yml`).
2. Ouvrez l'onglet **Actions** du dépôt.
3. Sélectionnez **Build Windows EXE**, puis **Run workflow** (ou poussez un commit sur `main`/`master`).
4. À la fin du traitement, ouvrez l'exécution réussie et téléchargez l'artefact `compta-syscohada-usgaap-windows`.
5. L'archive contient les exécutables `.exe` : une version installable et une version portable.

Pour publier les `.exe` dans l'onglet **Releases**, poussez un tag : `git tag v1.0.0 && git push origin v1.0.0`.

## Compiler sur votre ordinateur

Prérequis : Node.js 20 ou supérieur.

```bash
npm install
npm start
npm run dist:win
```

Les exécutables sont créés dans `release/`.

## Fonctions et limites à connaître

- L'interface, la saisie, le plan de comptes, les états comptables, les imports de fichiers et l'import ZIP proviennent du fichier HTML d'origine.
- Les bibliothèques ZIP, PDF, Excel et Word sont incluses localement : leur chargement ne dépend pas d'un CDN distant.
- L'export du journal CSV utilise le téléchargement standard du navigateur et fonctionne dans l'application de bureau.
- **L'analyse automatique des justificatifs par IA n'est pas encore opérationnelle dans cette version autonome.** Le HTML d'origine appelait `window.claude.use('sample')`, une API propre à un environnement Claude qui n'existe pas dans Electron. Une intégration à un fournisseur IA (API, clé sécurisée et règles de traitement) est nécessaire pour activer cette fonction. La saisie manuelle et les états comptables restent disponibles.
- Les données actuelles sont conservées dans le stockage local du profil de l'application. Faites régulièrement des sauvegardes de vos données ; cette version ne constitue pas encore un système multi-utilisateur ou une base comptable centralisée.

## Vérifications avant utilisation réelle

Valider les correspondances de comptes, les règles de présentation des états, les soldes d'ouverture, la TVA applicable et les écritures de clôture avec un professionnel comptable. Les tableaux générés doivent être contrôlés avant toute déclaration ou production officielle.
