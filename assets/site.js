/* =========================================================
   oPotiguarTV — CONFIGURAÇÃO DO SITE
   Edite só este bloco para trocar links, vídeos e agenda.
   ========================================================= */
const CONFIG = {
  canalTwitch: "opotiguartv",
  youtube: "",                 // ex.: "https://www.youtube.com/@opotiguartv"  (vazio = "em breve")
  rubinot: "https://rubinot.com.br",

  // Vídeos em destaque na página inicial.
  // Pegue o ID no link do YouTube: youtube.com/watch?v=ESTE_E_O_ID
  videos: [
    // { id: "dQw4w9WgXcQ", titulo: "Nome do vídeo", tipo: "Hunt" },
  ],

  // Agenda das lives (aparece na página Sobre)
  agenda: [
    ["Segunda a sexta", "a definir"],
    ["Sábado", "a definir"],
    ["Domingo", "folga"],
  ],
};

/* =========================================================
   Daqui para baixo é o funcionamento do site.
   ========================================================= */
const raiz = document.body.dataset.raiz || "./";
const pagina = document.body.dataset.pagina || "";

const ICONES = {
  raio: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 14h6.5L9 22l11-13h-7l2.5-7z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24"><path d="M4.3 3 3 6.4v13.1h4.6V22h2.6l2.5-2.5h3.7l5-5V3H4.3zm15.4 10.6-2.9 2.9h-4.6l-2.5 2.5v-2.5H5.8V4.7h13.9v8.9zM16.8 7.6v5h-1.7v-5h1.7zm-4.6 0v5h-1.7v-5h1.7z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

const LINKS = [
  ["inicio", "Início", ""],
  ["ferramentas", "Ferramentas", "ferramentas/"],
  ["guias", "Guias", "guias/"],
  ["sobre", "Sobre", "sobre/"],
];

const urlTwitch = "https://twitch.tv/" + CONFIG.canalTwitch;

/* ---------- Topo e rodapé ---------- */
function montarTopo() {
  const menu = LINKS.map(([id, nome, href]) =>
    `<a href="${raiz}${href}" class="${id === pagina ? "ativo" : ""}">${nome}</a>`).join("");
  const topo = document.createElement("header");
  topo.className = "topo";
  topo.innerHTML = `
    <div class="wrap">
      <a class="marca" href="${raiz}" aria-label="oPotiguarTV, início">
        <span class="raio">${ICONES.raio}</span><span>o<b>Potiguar</b>TV</span>
      </a>
      <nav class="menu" id="menu">${menu}</nav>
      <a class="selo-live" href="${urlTwitch}" target="_blank" rel="noopener">AO VIVO</a>
      <button class="btn-menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">${ICONES.menu}</button>
    </div>`;
  document.body.prepend(topo);
  const btn = topo.querySelector(".btn-menu");
  btn.addEventListener("click", () => {
    const aberto = topo.querySelector(".menu").classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
  });
}

function montarRodape() {
  const yt = CONFIG.youtube ? `<a href="${CONFIG.youtube}" target="_blank" rel="noopener">YouTube</a>` : "";
  const rodape = document.createElement("footer");
  rodape.className = "rodape";
  rodape.innerHTML = `
    <div class="wrap">
      <span>© ${new Date().getFullYear()} oPotiguarTV · Conteúdo de fã, sem ligação oficial com o RubinOT.</span>
      <nav>
        <a href="${urlTwitch}" target="_blank" rel="noopener">Twitch</a>${yt}
        <a href="${CONFIG.rubinot}" target="_blank" rel="noopener">RubinOT</a>
      </nav>
    </div>`;
  document.body.append(rodape);
}

/* ---------- Status da live ---------- */
let statusPeloPlayer = false;   // o player oficial da Twitch tem prioridade

function marcarLive(aoVivo) {
  document.body.classList.toggle("ao-vivo", aoVivo);
  const texto = document.querySelector("[data-status-live]");
  if (texto) texto.textContent = aoVivo ? "Ao vivo agora na Twitch" : "Offline no momento · siga para ser avisado";
}

// Usado nas páginas sem player (pode atrasar alguns minutos)
async function checarLive() {
  try {
    const r = await fetch("https://decapi.me/twitch/uptime/" + CONFIG.canalTwitch + "?t=" + Date.now(), { cache: "no-store" });
    const t = (await r.text()).toLowerCase();
    if (statusPeloPlayer || !r.ok || t.includes("error") || t.includes("not found")) return;
    marcarLive(!t.includes("offline"));
  } catch (e) { /* sem status: o site continua funcionando */ }
}

/* ---------- Player da Twitch ---------- */
function montarPlayer() {
  const caixa = document.querySelector("[data-player]");
  if (!caixa) return false;
  const host = location.hostname;
  if (!host) {
    caixa.innerHTML = `<div style="position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);text-align:center;padding:20px">O player da Twitch aparece quando o site estiver online.</div>`;
    return false;
  }
  caixa.innerHTML = `<div id="twitch-player" style="position:absolute;inset:0"></div>`;
  const s = document.createElement("script");
  s.src = "https://player.twitch.tv/js/embed/v1.js";
  s.onload = () => {
    const player = new Twitch.Player("twitch-player", {
      channel: CONFIG.canalTwitch, parent: [host],
      width: "100%", height: "100%", muted: true, autoplay: true,
    });
    // Eventos oficiais do player: avisam na hora quando a live entra ou cai
    player.addEventListener(Twitch.Player.ONLINE, () => { statusPeloPlayer = true; marcarLive(true); });
    player.addEventListener(Twitch.Player.OFFLINE, () => { statusPeloPlayer = true; marcarLive(false); });
    player.addEventListener(Twitch.Player.PLAYING, () => { statusPeloPlayer = true; marcarLive(true); });
  };
  document.head.append(s);
  return true;
}

/* ---------- Vídeos ---------- */
function montarVideos() {
  const lista = document.querySelector("[data-videos]");
  if (!lista) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
  if (!CONFIG.videos.length) {
    lista.innerHTML = Array.from({ length: 3 }, () => `
      <div class="video">
        <div class="thumb">${ICONES.play}</div>
        <div class="info"><h3>Vídeo em breve</h3><span>Novos conteúdos chegando</span></div>
      </div>`).join("");
    return;
  }
  lista.innerHTML = CONFIG.videos.slice(0, 6).map(v => `
    <a class="video" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">
      <div class="thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg"></div>
      <div class="info"><h3>${esc(v.titulo)}</h3><span>${esc(v.tipo || "Vídeo")}</span></div>
    </a>`).join("");
}

/* ---------- Links e agenda ---------- */
function preencherLinks() {
  document.querySelectorAll("[data-link='twitch']").forEach(a => { a.href = urlTwitch; });
  document.querySelectorAll("[data-link='rubinot']").forEach(a => { a.href = CONFIG.rubinot; });
  document.querySelectorAll("[data-link='youtube']").forEach(a => {
    if (CONFIG.youtube) { a.href = CONFIG.youtube; }
    else { a.removeAttribute("href"); a.style.opacity = ".55"; a.style.pointerEvents = "none"; const s = a.querySelector("span"); if (s) s.textContent = "em breve"; }
  });
  const agenda = document.querySelector("[data-agenda]");
  if (agenda) agenda.innerHTML = CONFIG.agenda.map(([dia, hora]) => `<tr><td>${dia}</td><td>${hora}</td></tr>`).join("");
}

/* ---------- Filtros (Guias) ---------- */
function ativarFiltros() {
  const botoes = document.querySelectorAll(".filtro");
  if (!botoes.length) return;
  botoes.forEach(b => b.addEventListener("click", () => {
    botoes.forEach(x => x.classList.toggle("ativo", x === b));
    const f = b.dataset.filtro;
    document.querySelectorAll("[data-voc]").forEach(c => {
      c.hidden = !(f === "todas" || c.dataset.voc.split(" ").includes(f));
    });
  }));
}

montarTopo();
montarRodape();
montarPlayer();
montarVideos();
preencherLinks();
ativarFiltros();
checarLive();
setInterval(() => { if (!statusPeloPlayer) checarLive(); }, 120000);
