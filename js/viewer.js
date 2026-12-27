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

  const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
  const pdfUrl = article.file.replace(/\.docx$/i, ".pdf");
  const openEl = document.querySelector("[data-article-open]");

  function exists(url) {
    return fetch(url, { method: "HEAD" }).then(
      function (res) {
        return res.ok;
      },
      function () {
        return false;
      }
    );
  }

  /* Dessine chaque page du PDF dans la page web, sans lecteur ni barre d’outils. */
  async function renderPdf(url) {
    const pdfjs = await import(PDFJS + "pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";
    const pdf = await pdfjs.getDocument({ url: url }).promise;

    for (let n = 1; n <= pdf.numPages; n += 1) {
      const page = await pdf.getPage(n);
      const base = page.getViewport({ scale: 1 });

      const sheet = document.createElement("div");
      sheet.className = "pdf-page";
      sheet.setAttribute("role", "group");
      sheet.setAttribute("aria-label", "Page " + n + " sur " + pdf.numPages);
      sheet.style.aspectRatio = base.width + " / " + base.height;

      const canvas = document.createElement("canvas");
      const text = document.createElement("div");
      text.className = "pdf-text";
      sheet.append(canvas, text);

      if (n === 1) {
        reader.classList.add("is-pdf");
        reader.replaceChildren(sheet);
      } else {
        reader.append(sheet);
      }

      /* Résolution fixe et nette, même sur écran haute densité ou après zoom. */
      const viewport = page.getViewport({ scale: 1840 / base.width });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({
        canvasContext: canvas.getContext("2d"),
        viewport: viewport,
      }).promise;

      /* Texte transparent par-dessus l’image : sélection, copie et recherche. */
      new ResizeObserver(function () {
        text.style.setProperty("--scale-factor", sheet.clientWidth / base.width);
      }).observe(sheet);
      await new pdfjs.TextLayer({
        textContentSource: page.streamTextContent(),
        container: text,
        viewport: base,
      }).render();
    }
  }

  exists(article.file).then(function (ok) {
    if (!ok) return;
    downloadEl.hidden = false;
    downloadEl.href = article.file;
    downloadEl.setAttribute("download", article.file.split("/").pop());
  });

  exists(pdfUrl).then(function (ok) {
    if (!ok) {
      status.textContent =
        "La version PDF de cet article n’est pas encore disponible.";
      return;
    }

    openEl.hidden = false;
    openEl.href = pdfUrl;

    renderPdf(pdfUrl).catch(function () {
      reader.classList.remove("is-pdf");
      status.textContent =
        "L’affichage dans la page n’a pas fonctionné. Utilisez le bouton « Ouvrir le PDF ».";
      reader.replaceChildren(status);
    });
  });
})();
