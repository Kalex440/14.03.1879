/* Appli installable : enregistrement du service worker, bouton « Installer », page #installer (guide élèves),
   bandeau « hors ligne ». Rien n'est envoyé : tout reste sur l'appareil. */
window.Appli = (() => {
  let invite = null; // évènement beforeinstallprompt (Chrome, Edge, Android)
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const safariIos = ios && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const installee = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  /* Service worker */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); invite = e; majBoutons(); });
  addEventListener("appinstalled", () => { invite = null; majBoutons(); });

  /* Bandeau hors ligne (dans le pied de page : ne recouvre rien) */
  function majReseau() {
    const b = document.getElementById("horsLigne"); if (!b) return;
    b.hidden = navigator.onLine;
  }
  addEventListener("online", majReseau); addEventListener("offline", majReseau);

  function majBoutons() {
    document.querySelectorAll("[data-installer]").forEach(b => { b.hidden = installee(); });
    const v = document.getElementById("apInstaller");
    if (v) v.hidden = !invite;
  }

  function init() {
    const f = document.querySelector("footer .wrap");
    if (f && !document.getElementById("lienInstaller")) {
      f.insertAdjacentHTML("beforeend", `<span aria-hidden="true" data-installer>·</span><a id="lienInstaller" data-installer href="#installer">📲 Installer l'appli</a>`);
      document.querySelector("footer").insertAdjacentHTML("afterbegin", `<p id="horsLigne" class="ap-horsligne" role="status" hidden>📴 Tu es hors ligne : les cours déjà enregistrés restent disponibles. Les audios et l'envoi des notes attendront Internet.</p>`);
    }
    majBoutons(); majReseau();
  }

  async function etatCache() {
    try {
      const noms = await caches.keys(), c = noms.find(n => n.startsWith("rs-cours-"));
      if (!c) return 0;
      return (await (await caches.open(c)).keys()).filter(r => /\/contenu\/[^/]+\/[^/]+\.md$/.test(r.url) && !/presentation\.md$/.test(r.url)).length;
    } catch (e) { return 0; }
  }

  async function page(main, outils) {
    const { fil, esc } = outils;
    document.title = "Installer l'appli · 14.03.1879";
    const deja = installee();
    main.innerHTML = `${fil([["Accueil", "#"], ["Installer l'appli", ""]])}
      <div class="card ap-tete"><img src="appli/icone-192.png" alt="" width="96" height="96">
        <div><h1>📲 Installer l'appli</h1>
        <p>Tu peux mettre le site sur ton écran d'accueil, comme une vraie appli : il s'ouvre en <b>plein écran</b>, avec l'icône de Ti Kamé, et <b>les cours marchent même sans Internet</b>.</p>
        ${deja ? `<p class="ap-ok">✅ C'est bon, tu utilises déjà l'appli installée.</p>` : ""}</div></div>

      <div class="card" ${deja ? "hidden" : ""}>
        <p><button class="btn" id="apInstaller" type="button" hidden>📲 Installer maintenant</button></p>
        <details ${ios ? "open" : ""}><summary><h2>🍎 Sur iPhone ou iPad</h2></summary>
          ${ios && !safariIos ? `<p class="ap-alerte">⚠️ Ouvre d'abord ce site dans <b>Safari</b> (sur iPhone, l'installation se fait depuis Safari). Copie l'adresse <code>kalex440.github.io/14.03.1879</code> et colle-la dans Safari.</p>` : ""}
          <ol class="ap-etapes">
            <li>Ouvre le site dans <b>Safari</b>.</li>
            <li>Touche le bouton <b>Partager</b> <span class="ap-ico" aria-hidden="true">⬆️</span> (le carré avec une flèche vers le haut, en bas de l'écran sur iPhone, en haut sur iPad).</li>
            <li>Fais défiler et touche <b>« Sur l'écran d'accueil »</b> <span class="ap-ico" aria-hidden="true">➕</span>.</li>
            <li>Laisse le nom « Révisions » (ou change-le) puis touche <b>Ajouter</b>.</li>
            <li>Ouvre l'appli depuis l'icône de Ti Kamé et <b>connecte-toi une fois</b> en cochant « Rester connecté ».</li>
          </ol></details>
        <details ${android ? "open" : ""}><summary><h2>🤖 Sur téléphone Android</h2></summary>
          <ol class="ap-etapes">
            <li>Ouvre le site dans <b>Chrome</b>.</li>
            <li>Touche le bouton « Installer maintenant » ci-dessus, ou le menu <b>⋮</b> puis <b>« Installer l'application »</b> (ou « Ajouter à l'écran d'accueil »).</li>
            <li>Confirme avec <b>Installer</b>. L'icône apparaît avec tes autres applis.</li>
          </ol></details>
        <details ${!ios && !android ? "open" : ""}><summary><h2>💻 Sur ordinateur (Windows, Mac, Chromebook)</h2></summary>
          <ol class="ap-etapes">
            <li>Ouvre le site dans <b>Chrome</b> ou <b>Edge</b>.</li>
            <li>Clique sur l'icône <b>Installer</b> <span class="ap-ico" aria-hidden="true">⊕</span> à droite de la barre d'adresse (ou le bouton « Installer maintenant » ci-dessus).</li>
            <li>Confirme. L'appli s'ouvre dans sa propre fenêtre et se range dans le menu Démarrer (ou le Launchpad).</li>
          </ol>
          <p class="note">Sur Mac avec Safari : menu <b>Fichier</b> › <b>Ajouter au Dock</b>.</p></details>
      </div>

      <div class="card"><h2>📴 Réviser sans Internet</h2>
        <p>Dès ta première visite, l'appli enregistre tous les cours sur ton appareil. Ensuite, chaque fois que tu es connecté, elle se met à jour toute seule.</p>
        <p id="apEtat" class="note" aria-live="polite">Vérification…</p>
        <p><button class="btn alt" id="apMaj" type="button">🔄 Mettre à jour les cours hors ligne</button></p>
        <div class="ap-barre" hidden><span></span></div>
        <p class="note">Marchent sans Internet : cours, exercices, QCM, flashcards, jeux, fiches. Demandent Internet : la voix de Ti Kamé et les podcasts (ta voix d'appareil prend le relais), les sujets de l'APMEP, la classe virtuelle et l'envoi de tes notes à Kendji.</p></div>

      <div class="card"><h2>❓ Bon à savoir</h2><ul>
        <li><b>C'est gratuit</b> et ce n'est pas une appli du store : rien à télécharger ailleurs, aucun compte à créer.</li>
        <li><b>Ta progression reste sur ton appareil</b>, comme sur le site. Sur iPhone, l'appli installée et Safari ne partagent pas leurs données : tes notes et ton personnage repartent de zéro dans l'appli. Le plus simple : n'utilise plus que l'appli.</li>
        <li><b>Pour la supprimer</b> : appui long sur l'icône puis « Supprimer » (iPhone, Android), ou dans l'appli ouverte sur ordinateur, menu <b>⋯</b> › « Désinstaller ». Les cours enregistrés partent avec elle.</li>
        <li>Les cours enregistrés prennent environ <b>2,5 Mo</b> (les audios ne sont pas enregistrés).</li>
      </ul></div>`;

    const bI = main.querySelector("#apInstaller");
    bI.onclick = async () => { if (!invite) return; invite.prompt(); try { await invite.userChoice; } catch (e) {} invite = null; majBoutons(); };
    majBoutons();

    const etat = main.querySelector("#apEtat"), bM = main.querySelector("#apMaj"), barre = main.querySelector(".ap-barre"), fill = barre.firstElementChild;
    const afficher = async () => {
      if (!("serviceWorker" in navigator) || !window.caches) { etat.textContent = "Ce navigateur ne permet pas le mode hors ligne."; bM.hidden = true; return; }
      const n = await etatCache();
      etat.textContent = n ? `✅ ${n} chapitres enregistrés sur cet appareil.` : "Les cours ne sont pas encore enregistrés sur cet appareil (il faut être connecté à Internet).";
    };
    afficher();
    bM.onclick = async () => {
      if (!navigator.onLine) { etat.textContent = "Connecte-toi à Internet pour mettre à jour les cours."; return; }
      const reg = await navigator.serviceWorker.ready.catch(() => null);
      if (!reg || !reg.active) { etat.textContent = "Patiente quelques secondes puis réessaie."; return; }
      bM.disabled = true; barre.hidden = false; fill.style.width = "0";
      const ecoute = e => {
        const d = e.data || {};
        if (d.type === "progres") { fill.style.width = Math.round(100 * d.fait / d.total) + "%"; etat.textContent = `Enregistrement… ${d.fait} / ${d.total}`; }
        if (d.type === "fini" || d.type === "erreur") {
          navigator.serviceWorker.removeEventListener("message", ecoute); bM.disabled = false; barre.hidden = true;
          if (d.type === "erreur") etat.textContent = "La mise à jour n'a pas abouti. Réessaie avec une meilleure connexion."; else afficher();
        }
      };
      navigator.serviceWorker.addEventListener("message", ecoute);
      reg.active.postMessage({ type: "ranger-tout" });
    };
  }

  return { init, page, installee };
})();
