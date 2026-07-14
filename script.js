/* ============================================================
   Jens 60 · Cilento — gemeinsames Skript für alle Seiten
   ============================================================ */

/* =====================================================================
   !! WICHTIG – EINMALIG ANPASSEN (für die Fotogalerie) !!
   Trage hier deinen GitHub-Benutzernamen und den Repository-Namen ein.
   Beispiel: Wenn deine Seite unter
   https://github.com/anna-p/jens60 liegt, dann:
   GITHUB_USER = "anna-p" und GITHUB_REPO = "jens60"
   ===================================================================== */
const GITHUB_USER = "DEIN-GITHUB-NAME";   // <-- EDIT
const GITHUB_REPO = "DEIN-REPO-NAME";     // <-- EDIT
const FOTO_ORDNER = "fotos";              // Ordnername im Repo (so lassen)

/* ---------- 1. Mobile Navigation ---------- */
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

/* ---------- 2. Karte (nur auf karte.html aktiv) ---------- */
(function () {
  const mapEl = document.getElementById("map");
  if (!mapEl || typeof L === "undefined") return;

  const map = L.map("map").setView([40.31, 14.96], 11);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'
  }).addTo(map);

  // Keramikfliesen-Marker in vier Farben
  function tilePin(farbe) {
    return L.divIcon({
      className: "",
      html: '<div class="tile-pin ' + farbe + '"></div>',
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -14]
    });
  }

  /* Orte: [Breitengrad, Längengrad, Farbe, Titel, Beschreibung]
     Farben: "" = Terrakotta (Orte/Kultur), "sea" = Küste/Meer,
             "olive" = Natur/Wandern, "ochre" = unsere Basis          */
  const orte = [
    // EDIT: Koordinaten des Agriturismo ggf. anpassen (aktuell: Umgebung
    // von Santa Maria di Castellabate – exakten Punkt in Google Maps
    // nachschlagen: Rechtsklick auf den Ort → Koordinaten kopieren)
    [40.2830, 14.9560, "ochre", "🏡 Agriturismo Sant'Andrea",
     "Unsere Basis für das Wochenende – zwischen Olivenbäumen oberhalb der Küste."],

    [40.2789, 14.9528, "", "🏰 Castellabate – Borgo Antico",
     "Mittelalterliches Bergdorf mit Castello dell'Abate und Blick bis Capri. Drehort von „Benvenuti al Sud“."],

    [40.2778, 14.9408, "sea", "🌅 Santa Maria – Uferpromenade",
     "Porto delle Gatte, Palazzo Perrotti und der beste Sonnenuntergang der Reise."],

    [40.2606, 14.9330, "sea", "🐟 San Marco di Castellabate",
     "Ruhiges Fischerdorf – fangfrischer Fisch, kleiner Hafen, Startpunkt der Licosa-Wanderung."],

    [40.2513, 14.9046, "olive", "🥾 Punta Licosa",
     "Leichte Küstenwanderung durch Pinien und Macchia bis zur Leuchtturm-Insel der Sirene Leukosia."],

    [40.2280, 14.9350, "olive", "🤿 Ogliastro Marina",
     "Pinienwald bis ans Meer, klares Wasser – top zum Schnorcheln; Nistgebiet von Meeresschildkröten."],

    [40.4221, 15.0055, "", "🏛️ Paestum",
     "Drei der besterhaltenen griechischen Tempel der Welt (UNESCO). Ca. 30 Minuten Fahrt."],

    [40.3487, 14.9905, "sea", "🏖️ Agropoli",
     "Lebhaftes Küstenstädtchen mit Altstadt auf dem Felsen und Blue-Flag-Stränden."],

    [40.3400, 14.9720, "olive", "🌿 Trentova-Bucht / Sentiero dei Trezeni",
     "Küstenwanderweg von Santa Maria zur Trentova-Bucht – unterwegs Blicke bis zur Amalfiküste."]
  ];

  const gruppe = [];
  orte.forEach(function (o) {
    const m = L.marker([o[0], o[1]], { icon: tilePin(o[2]) })
      .addTo(map)
      .bindPopup("<b>" + o[3] + "</b><br>" + o[4]);
    gruppe.push(m);
  });

  // Karte so zoomen, dass alle Pins sichtbar sind
  map.fitBounds(L.featureGroup(gruppe).getBounds().pad(0.15));
})();

/* ---------- 3. Fotogalerie (nur auf fotos.html aktiv) ---------- */
(function () {
  const gallery = document.getElementById("gallery");
  const status = document.getElementById("gallery-status");
  if (!gallery || !status) return;

  const bildEndungen = /\.(jpe?g|png|gif|webp|avif)$/i;

  if (GITHUB_USER === "DEIN-GITHUB-NAME") {
    status.textContent = "Galerie noch nicht eingerichtet – bitte GITHUB_USER und GITHUB_REPO in script.js eintragen.";
    return;
  }

  const url = "https://api.github.com/repos/" + GITHUB_USER + "/" + GITHUB_REPO +
              "/contents/" + FOTO_ORDNER;

  fetch(url)
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (dateien) {
      const bilder = dateien.filter(function (f) {
        return f.type === "file" && bildEndungen.test(f.name);
      });

      if (bilder.length === 0) {
        status.textContent = "Noch keine Fotos hochgeladen – sei die/der Erste!";
        return;
      }

      status.style.display = "none";
      bilder.forEach(function (f) {
        const a = document.createElement("a");
        a.href = f.download_url;
        const img = document.createElement("img");
        img.src = f.download_url;
        img.alt = f.name.replace(bildEndungen, "").replace(/[-_]/g, " ");
        img.loading = "lazy";
        a.appendChild(img);
        a.addEventListener("click", function (e) {
          e.preventDefault();
          openLightbox(f.download_url, img.alt);
        });
        gallery.appendChild(a);
      });
    })
    .catch(function (err) {
      status.textContent = "Fotos konnten nicht geladen werden (" + err.message +
        "). Stimmen GITHUB_USER/GITHUB_REPO in script.js? Ist das Repo öffentlich?";
    });

  /* Lightbox */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || "Foto";
    lb.classList.add("open");
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lbImg.src = "";
  }
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    lbClose.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }
})();
