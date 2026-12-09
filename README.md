# Forum 2026 · Fédération des associations

Application de démonstration du forum, avec programme filtrable, annuaire des stands, informations d’accessibilité et formulaire de contact. Le cas pédagogique fournit le nom de l’événement. Les autres données sont illustratives, y compris le mercredi 16 décembre 2026 retenu pour représenter l’échéance à une semaine.

## Lancer l’incrément

Avec Node.js 22 ou supérieur, depuis ce dossier.

```powershell
node serveur.js
```

- [Application](http://127.0.0.1:4326/)
- [Sprint et documentation dans le navigateur](http://127.0.0.1:4326/equipe/)
- [Kanban GitHub du sprint](https://github.com/users/antoinedag/projects/2/views/1)
- [Documentation versionnée sur GitHub](docs/README.md)
- [Stories GitHub avec critères et estimations](https://github.com/antoinedag/forum-associations-2026/issues?q=is%3Aissue)
- [Pull requests et revues GitHub](https://github.com/antoinedag/forum-associations-2026/pulls?q=is%3Apr)
- [Canal de la squad sur Slack](https://app.slack.com/client/T0CQGMDHRRV/C0CR1Q6DJ7N)

## Tester

```powershell
npm test
npm run build
git log --graph --oneline --all
```

Le serveur local écoute sur 127.0.0.1 et le port 4326. Les contacts de démonstration sont écrits individuellement dans `var/messages/`, en dehors des ressources web et de Git. La version hébergée écrit dans la table D1 `contact_messages`. Le formulaire affiche une référence et l’organisation peut consulter les enregistrements à partir du stockage. Aucun routage e-mail n’est configuré.

## Utilisation de l’IA

Codex a contribué à la conception, au code, à la documentation et aux contrôles. Le visuel `web/assets/forum.jpg` a été généré avec l’outil ImageGen intégré à Codex.

> Use case photorealistic-natural. Website hero editorial wide landscape photograph for a fictional French federation of associations forum. A lively but intimate Paris community associations fair in a bright industrial civic hall, with volunteers of varied ages and backgrounds informally talking around tables, someone with curly hair and ochre knitwear in the foreground on the right, other people and display stands receding to the left. Natural mid-morning light through tall windows, candid expressions, warm and optimistic, contemporary French editorial photography with honest textures. Terracotta, rust, warm cream, muted teal. Compose for a landscape crop including visible faces predominantly across the center and right. No text, no legible signs, no logos, no watermark.
