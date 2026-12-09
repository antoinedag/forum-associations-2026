# Recette et démonstration

## Déroulé de la démonstration

- Ouvrir la page du forum et repérer la date, les horaires et les liens de navigation.
- Dans le programme, choisir Matin pour afficher deux activités, puis Après-midi pour en afficher trois. Revenir aux cinq activités.
- Dans les stands, rechercher « fenetres » et vérifier que Fenêtres sur Scène apparaît. Choisir Sport pour vérifier le message sans résultat. Effacer la recherche pour retrouver Terrain Commun.
- Ouvrir Infos pratiques puis cliquer sur le bouton d’accessibilité. Vérifier le sujet présélectionné dans le formulaire.
- Saisir un nom fictif, demo@example.test et un message de dix caractères ou plus. L’envoi affiche une référence après l’écriture côté serveur.
- Ouvrir le tableau et les pull requests, puis présenter la décision qui relie FOR-06 au report de FOR-07.

## Contrôles automatisés

- Lancer `npm test` pour contrôler la page, la photo, les erreurs de saisie, le refus d’autres origines et la taille maximale des requêtes.
- Les tests lancent le serveur et vérifient deux envois simultanés, les fichiers résultants et l’absence de route publique d’accès aux messages.
- En local, les demandes sont enregistrées dans var/messages. La version Sites utilise D1. La référence permet de retrouver un enregistrement pendant la démonstration.

## Résultats de la recette du 9 décembre 2026

- Dans le navigateur, les filtres du programme ont affiché 2, 3 et 5 activités. La recherche sans accents et la combinaison avec le filtre Sport ont donné les résultats attendus.
- Le bouton d’accessibilité a présélectionné le bon sujet. Un envoi fictif a affiché une référence, retrouvée dans le fichier écrit par le serveur local.
- À largeur mobile, le contenu a tenu sans défilement horizontal. Le contrôle a aussi confirmé le chargement du visuel et les liens internes de la page.
- L’espace de projet a affiché les sept stories et les quatre pages de documentation.
