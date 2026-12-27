# Plant Growth Monitoring — site vitrine

Site **statique** (HTML / CSS / JS) qui rassemble, pour l’enseignant, les livrables du projet IoT **Plant Growth Monitoring** (ENSA Berrechid).

Le code du système (Raspberry Pi, API, dashboard) reste dans le dépôt technique :

**https://github.com/abd-mjahdi/projet-iot**

Ce travail a été réalisé sous la supervision de **Pr. Hnini**.

## Ouvrir le site

Aucun build. Ouvrez `index.html` via un petit serveur HTTP (recommandé, pour que la détection des fichiers et la lecture des articles fonctionnent) :

```bash
# Python
python -m http.server 8080
```

Puis : http://localhost:8080

Sur GitHub : **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Où déposer les fichiers

Voir [DEPOSER-LES-FICHIERS.md](DEPOSER-LES-FICHIERS.md). Les chemins sont aussi listés dans `js/config.js`.

| Livrable | Chemin |
|---|---|
| Vidéo de démo | `assets/video/demonstration.mp4` |
| Affiche vidéo (optionnel) | `assets/video/poster.jpg` |
| Captures du dashboard | `assets/captures/01.png`, `02.png`, … |
| Power BI | `assets/powerbi/rapport-kpi.pbix` |
| Présentation PowerPoint | `assets/presentation/presentation.pptx` |
| Article groupe | `assets/articles/article-groupe.docx` |
| Article MAATAOUI BELABBES Mohammed | `assets/articles/article-maataoui-belabbes.docx` |
| Article MJAHDI Abdelouahab | `assets/articles/article-mjahdi.docx` |
| Article ITTAS Abdelali | `assets/articles/article-ittas.docx` |
| Article SAHRAOUI Youness | `assets/articles/article-sahraoui.docx` |
| Rapport Word | `assets/rapports/rapport-projet.docx` |

Si la vidéo dépasse **100 Mo**, GitHub la refusera : hébergez-la sur YouTube et collez l’URL dans `js/config.js` (`video.youtube`).

## Équipe

- MAATAOUI BELABBES Mohammed
- MJAHDI Abdelouahab
- ITTAS Abdelali
- SAHRAOUI Youness

Les thèmes d’articles dans `js/config.js` sont des propositions : changez-les si besoin.
