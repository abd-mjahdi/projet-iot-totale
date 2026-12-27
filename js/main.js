(function () {
  const config = window.PGM_CONFIG;
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#menu-principal");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function fileExists(url) {
    return fetch(url, { method: "HEAD" }).then(
      function (res) {
        return res.ok;
      },
      function () {
        return false;
      }
    );
  }

  function markReady(statusEl, label) {
    if (!statusEl) return;
    statusEl.textContent = label;
    statusEl.classList.add("is-ready");
  }

  function enableDownload(link, href, label) {
    if (!link) return;
    link.hidden = false;
    link.href = href;
    if (label) link.textContent = label;
    link.setAttribute("download", href.split("/").pop());
  }

  function youtubeId(url) {
    if (!url) return "";
    var match = url.match(
      /(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{6,})/
    );
    return match ? match[1] : "";
  }

  async function setupVideo() {
    var frame = document.querySelector("[data-video-frame]");
    if (!frame) return;
    var placeholder = frame.querySelector("[data-video-placeholder]");
    var video = frame.querySelector("[data-demo-video]");
    var embed = frame.querySelector("[data-youtube-embed]");
    var yt = youtubeId(config.video.youtube);

    if (yt && embed) {
      embed.hidden = false;
      embed.innerHTML =
        '<iframe src="https://www.youtube.com/embed/' +
        yt +
        '" title="Démonstration Plant Growth Monitoring" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>';
      if (placeholder) placeholder.hidden = true;
      if (video) video.hidden = true;
      return;
    }

    var ready = await fileExists(config.video.file);
    if (ready && video) {
      if (await fileExists(config.video.poster)) {
        video.poster = config.video.poster;
      }
      var source = document.createElement("source");
      source.src = config.video.file;
      source.type = "video/mp4";
      video.appendChild(source);
      video.hidden = false;
      if (placeholder) placeholder.hidden = true;
    }
  }

  async function setupPowerBi() {
    var pbixCard = document.querySelector('[data-file-card="powerbi-pbix"]');
    var pdfCard = document.querySelector('[data-file-card="powerbi-pdf"]');
    var preview = document.querySelector("[data-powerbi-preview]");

    if (pbixCard && (await fileExists(config.powerbi.pbix))) {
      markReady(pbixCard.querySelector("[data-status]"), "Fichier disponible");
      enableDownload(
        pbixCard.querySelector("[data-download]"),
        config.powerbi.pbix,
        "Télécharger le .pbix"
      );
    }

    if (pdfCard && (await fileExists(config.powerbi.pdf))) {
      markReady(pdfCard.querySelector("[data-status]"), "Fichier disponible");
      enableDownload(
        pdfCard.querySelector("[data-download]"),
        config.powerbi.pdf,
        "Télécharger le PDF"
      );
    }

    if (preview && (await fileExists(config.powerbi.preview))) {
      preview.hidden = false;
      preview.querySelector("img").src = config.powerbi.preview;
    }
  }

  function initials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (part) {
        return part[0];
      })
      .join("")
      .toUpperCase();
  }

  function articleCard(article) {
    var articleEl = document.createElement("article");
    articleEl.className = "article-card";
    articleEl.setAttribute("data-article-card", article.id);
    articleEl.innerHTML =
      '<span class="avatar">' +
      initials(article.authors) +
      "</span>" +
      '<p class="resource-kicker">Article individuel</p>' +
      "<h3>" +
      article.authors +
      "</h3>" +
      "<p>" +
      article.theme +
      "</p>" +
      '<p class="file-status" data-status>Bientôt disponible</p>' +
      '<div class="card-actions">' +
      '<a class="btn btn-primary" data-view href="article.html?id=' +
      article.id +
      '" hidden>Lire</a>' +
      '<a class="btn btn-ghost" data-download href="#" hidden>Télécharger</a>' +
      "</div>";
    return articleEl;
  }

  async function setupArticles() {
    var memberRoot = document.querySelector("[data-member-articles]");
    var members = config.articles.filter(function (item) {
      return item.kind === "membre";
    });
    if (memberRoot) {
      members.forEach(function (article) {
        memberRoot.appendChild(articleCard(article));
      });
    }

    for (const article of config.articles) {
      var card = document.querySelector(
        '[data-article-card="' + article.id + '"]'
      );
      if (!card) continue;
      if (await fileExists(article.file)) {
        markReady(card.querySelector("[data-status]"), "Fichier disponible");
        enableDownload(card.querySelector("[data-download]"), article.file);
        var view = card.querySelector("[data-view]");
        if (view) view.hidden = false;
      }
    }
  }

  async function setupRapport() {
    var status = document.querySelector("[data-rapport-status]");
    var link = document.querySelector("[data-rapport-download]");
    if (await fileExists(config.rapport.file)) {
      markReady(status, "Fichier disponible");
      enableDownload(link, config.rapport.file, "Télécharger le rapport");
    }
  }

  setupVideo();
  setupPowerBi();
  setupArticles();
  setupRapport();
})();
