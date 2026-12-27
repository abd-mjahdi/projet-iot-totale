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
        '?autoplay=1&mute=1" title="Démonstration Plant Growth Monitoring" allowfullscreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>';
      if (placeholder) placeholder.hidden = true;
      if (video) video.hidden = true;
      return;
    }

    var ready = await fileExists(config.video.file);
    if (ready && video) {
      if (await fileExists(config.video.poster)) {
        video.poster = config.video.poster;
      }
      video.autoplay = true;
      video.muted = true;
      var source = document.createElement("source");
      source.src = config.video.file;
      source.type = "video/mp4";
      video.appendChild(source);
      video.hidden = false;
      if (placeholder) placeholder.hidden = true;
      video.play().catch(function () {});
    }
  }

  async function setupPowerBi() {
    var pbixCard = document.querySelector('[data-file-card="powerbi-pbix"]');
    if (pbixCard && (await fileExists(config.powerbi.pbix))) {
      markReady(pbixCard.querySelector("[data-status]"), "Fichier disponible");
      enableDownload(
        pbixCard.querySelector("[data-download]"),
        config.powerbi.pbix,
        "Télécharger le .pbix"
      );
    }
  }

  async function discoverCaptures() {
    var folder = (config.captures && config.captures.folder) || "assets/captures";
    var max = (config.captures && config.captures.max) || 20;
    var exts = [".png", ".jpg", ".jpeg", ".webp"];
    var found = [];
    for (var i = 1; i <= max; i++) {
      var name = String(i).padStart(2, "0");
      var hit = null;
      for (var e = 0; e < exts.length; e++) {
        var url = folder + "/" + name + exts[e];
        if (await fileExists(url)) {
          hit = url;
          break;
        }
      }
      if (!hit) break;
      found.push(hit);
    }
    return found;
  }

  async function setupSlideshow() {
    var root = document.querySelector("[data-slideshow]");
    if (!root) return;

    var frame = root.querySelector("[data-slideshow-frame]");
    var placeholder = root.querySelector("[data-slideshow-placeholder]");
    var img = root.querySelector("[data-slideshow-image]");
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    var bar = root.querySelector("[data-slideshow-bar]");
    var count = root.querySelector("[data-slideshow-count]");
    var dots = root.querySelector("[data-slideshow-dots]");
    var slides = await discoverCaptures();
    var index = 0;

    if (!slides.length) return;

    function show(i) {
      index = (i + slides.length) % slides.length;
      img.hidden = false;
      img.src = slides[index];
      img.alt = "Capture d’écran " + (index + 1) + " sur " + slides.length;
      if (placeholder) placeholder.hidden = true;
      if (prev) prev.hidden = slides.length < 2;
      if (next) next.hidden = slides.length < 2;
      if (bar) bar.hidden = false;
      if (count) {
        count.textContent = index + 1 + " / " + slides.length;
      }
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (dot, d) {
          dot.classList.toggle("is-active", d === index);
        });
      }
    }

    img.addEventListener("load", function () {
      if (img.naturalWidth && img.naturalHeight && frame) {
        frame.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight;
      }
    });

    if (dots) {
      dots.innerHTML = "";
      slides.forEach(function (_slide, d) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", "Aller à la capture " + (d + 1));
        btn.addEventListener("click", function () {
          show(d);
        });
        dots.appendChild(btn);
      });
    }

    if (prev) {
      prev.addEventListener("click", function () {
        show(index - 1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        show(index + 1);
      });
    }

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      }
    });

    var touchX = null;
    root.addEventListener("touchstart", function (event) {
      if (event.changedTouches[0]) touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    root.addEventListener("touchend", function (event) {
      if (touchX == null || !event.changedTouches[0]) return;
      var dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    show(0);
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

  async function setupPresentation() {
    var status = document.querySelector("[data-presentation-status]");
    var link = document.querySelector("[data-presentation-download]");
    if (await fileExists(config.presentation.file)) {
      markReady(status, "Fichier disponible");
      enableDownload(
        link,
        config.presentation.file,
        "Télécharger la présentation"
      );
    }
  }

  setupVideo();
  setupPowerBi();
  setupSlideshow();
  setupArticles();
  setupRapport();
  setupPresentation();
})();
