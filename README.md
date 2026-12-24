# Prestige | Programmation d’applications web 1

Ce site vitrine présente la bière haïtienne Prestige, son histoire, sa fabrication et les activités qui l’entourent. Il reprend le projet de l’examen intra et ses cinq pages pour l’examen final de l’Université Quisqueya, session 2025-2026.

Il s’agit d’un exercice universitaire indépendant. Les projets et les coordonnées sont illustratifs.

## Trois améliorations JavaScript

1. **Recherche instantanée** — Dans **Projets**, saisir « fierte » pour retrouver « Fierté haïtienne ». À chaque saisie, la fonction `filterProjects()` compare le texte aux fiches sans tenir compte des accents ni des majuscules. Elle actualise le nombre de résultats et respecte la catégorie sélectionnée. Le bouton **Tout afficher** réinitialise les filtres.
2. **Favoris persistants** — Cliquer sur le cœur de « Carnaval », recharger la page et choisir **Favoris**. Les identifiants sont enregistrés dans le `localStorage` de ce navigateur. Un second clic sur le cœur retire le projet. Si le stockage est bloqué, la sélection reste utilisable jusqu’au rechargement.
3. **Formulaire avec validation et aperçu** — Dans **Contact**, saisir une adresse incomplète puis la corriger. Le script vérifie les champs obligatoires, le format de l’adresse et la longueur du message (10 à 500 caractères). Le bouton **Aperçu du message** permet de relire et de modifier le texte. **Ouvrir ma messagerie** prépare un brouillon via un lien `mailto:`. Le visiteur choisit le destinataire et confirme l’envoi dans sa messagerie. Aucune donnée du formulaire n’est enregistrée sur le site.

## Organisation

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil et carrousel de photos |
| `about.html` | Histoire, métiers et valeurs |
| `services.html` | Services et étapes de fabrication |
| `projects.html` et `js/projects.js` | Galerie, recherche et favoris |
| `contact.html` et `js/contact.js` | Formulaire, carte et questions fréquentes |
| `css/style.css` | Mise en page responsive et thèmes |
| `js/main.js` | Thème, navigation et animations déjà présents à l’intra |
| `images/` | Photographies du projet initial |

## Lancement

Depuis le dossier du projet, ouvrir `index.html` avec Live Server dans VS Code ou lancer `python -m http.server 8000` puis ouvrir [localhost:8000](http://localhost:8000/).

Le site utilise HTML, CSS, JavaScript et Bootstrap 5.3.2. Il ne nécessite aucune compilation. Une connexion Internet permet de charger Bootstrap, Bootstrap Icons, les polices Google Fonts et la carte OpenStreetMap.
