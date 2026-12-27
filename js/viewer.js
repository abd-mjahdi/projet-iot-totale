(function () {
  const config = window.PGM_CONFIG;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "groupe";
  const article = config.articles.find(function (item) {
    return item.id === id;
  });

  const titleEl = document.querySelector("[data-article-title]");
  const authorsEl = document.querySelector("[data-article-authors]");
  const kickerEl = document.querySelector("[data-article-kicker]");
  const downloadEl = document.querySelector("[data-article-download]");
  const reader = document.querySelector("[data-reader]");
  const status = document.querySelector("[data-reader-status]");

  if (!article) {
    document.title = "Article introuvable — Plant Growth Monitoring";
    if (titleEl) titleEl.textContent = "Article introuvable";
    if (status) {
      status.textContent =
        "Cet identifiant n’existe pas. Retournez à la liste des articles.";
    }
    return;
  }

  document.title = article.authors + " — Plant Growth Monitoring";
  if (titleEl) titleEl.textContent = article.theme;
  if (authorsEl) authorsEl.textContent = article.authors;
  if (kickerEl) {
    kickerEl.textContent =
      article.kind === "groupe" ? "Article collectif" : "Article individuel";
  }

  function showDownload() {
    downloadEl.hidden = false;
    downloadEl.href = article.file;
    downloadEl.setAttribute("download", article.file.split("/").pop());
  }

  fetch(article.file)
    .then(function (res) {
      if (!res.ok) throw new Error("missing");
      showDownload();
      return res.arrayBuffer();
    })
    .then(function (buffer) {
      if (typeof mammoth === "undefined") {
        throw new Error("mammoth");
      }
      return mammoth.convertToHtml({ arrayBuffer: buffer });
    })
    .then(function (result) {
      reader.classList.add("prose");
      reader.innerHTML = result.value || "<p>Le document est vide.</p>";
    })
    .catch(function (err) {
      if (err && err.message === "missing") {
        status.textContent =
          "Cet article n’est pas encore disponible. Revenez un peu plus tard, ou utilisez le bouton de téléchargement lorsqu’il apparaîtra.";
        return;
      }
      showDownload();
      status.textContent =
        "La lecture dans le navigateur n’est pas disponible. Téléchargez le fichier Word.";
    });
})();
