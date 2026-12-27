/**
 * Chemins des livrables.
 * Déposez vos fichiers aux emplacements indiqués, sans changer les noms
 * (ou mettez à jour les chemins ici, puis dans DEPOSER-LES-FICHIERS.md).
 */
window.PGM_CONFIG = {
  githubUrl: "https://github.com/abd-mjahdi/projet-iot",
  supervisor: "Pr. Hnini",
  school: "ENSA Berrechid",
  projectName: "Plant Growth Monitoring",

  video: {
    file: "assets/video/demonstration.mp4",
    poster: "assets/video/poster.jpg",
    /* Si la vidéo est sur YouTube, collez l’URL ici (prioritaire sur le fichier). */
    youtube: "",
  },

  powerbi: {
    pbix: "assets/powerbi/rapport-kpi.pbix",
    pdf: "assets/powerbi/rapport-kpi.pdf",
    preview: "assets/powerbi/apercu.png",
  },

  rapport: {
    file: "assets/rapports/rapport-projet.docx",
    title: "Rapport de projet",
  },

  articles: [
    {
      id: "groupe",
      kind: "groupe",
      authors: "Équipe Plant Growth Monitoring",
      title: "Article collectif — vue d’ensemble du projet",
      theme: "Plant Growth Monitoring : architecture, résultats et perspectives",
      file: "assets/articles/article-groupe.docx",
    },
    {
      id: "maataoui",
      kind: "membre",
      authors: "MAATAOUI BELABBES Mohammed",
      title: "Article individuel",
      theme: "Interface web et tableau de bord",
      file: "assets/articles/article-maataoui-belabbes.docx",
    },
    {
      id: "mjahdi",
      kind: "membre",
      authors: "MJAHDI Abdelouahab",
      title: "Article individuel",
      theme: "Backend, bases de données et cloud",
      file: "assets/articles/article-mjahdi.docx",
    },
    {
      id: "ittas",
      kind: "membre",
      authors: "ITTAS Abdelali",
      title: "Article individuel",
      theme: "Capteurs, Raspberry Pi et acquisition",
      file: "assets/articles/article-ittas.docx",
    },
    {
      id: "sahraoui",
      kind: "membre",
      authors: "SAHRAOUI Youness",
      title: "Article individuel",
      theme: "Prévisions (ML) et indicateurs Power BI",
      file: "assets/articles/article-sahraoui.docx",
    },
  ],
};
