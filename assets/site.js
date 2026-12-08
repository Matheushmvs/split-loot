/* =========================================================
   oPotiguarTV — CONFIGURAÇÃO DO SITE
   Edite só este bloco para trocar links e vídeos.
   ========================================================= */
const CONFIG = {
  canalTwitch: "opotiguartv",
  youtube: "",                 // ex.: "https://www.youtube.com/@opotiguartv"  (vazio = "em breve")
  rubinot: "https://rubinot.com.br",

  // Login com a Twitch: cole aqui o Client ID do app criado em dev.twitch.tv/console
  twitchClientId: "",

  // Vídeos em destaque na página inicial.
  // Pegue o ID no link do YouTube: youtube.com/watch?v=ESTE_E_O_ID
  videos: [
    // { id: "dQw4w9WgXcQ", titulo: "Nome do vídeo", tipo: "Hunt" },
  ],
};

/* =========================================================
   Daqui para baixo é o funcionamento do site.
   ========================================================= */
const raiz = document.body.dataset.raiz || "./";
const urlRaiz = new URL(raiz, location.href).href;
const urlTwitch = "https://twitch.tv/" + CONFIG.canalTwitch;
const escTexto = s => String(s).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");

const ICONES = {
  raio: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4 14h6.5L9 22l11-13h-7l2.5-7z"/></svg>',
  twitch: '<svg viewBox="0 0 24 24"><path d="M4.3 3 3 6.4v13.1h4.6V22h2.6l2.5-2.5h3.7l5-5V3H4.3zm15.4 10.6-2.9 2.9h-4.6l-2.5 2.5v-2.5H5.8V4.7h13.9v8.9zM16.8 7.6v5h-1.7v-5h1.7zm-4.6 0v5h-1.7v-5h1.7z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  casa: '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/></svg>',
  ferramenta: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>',
  moeda: '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  mapa: '<svg viewBox="0 0 24 24"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><path d="M8 2v16M16 6v16"/></svg>',
  roda: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M12 14.5V21M3 12h6.5M14.5 12H21M5.6 5.6l4.6 4.6M13.8 13.8l4.6 4.6M18.4 5.6l-4.6 4.6M10.2 13.8l-4.6 4.6"/></svg>',
  livro: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
};

// Menu lateral em grupos: [título, ícone, [[nome, caminho], ...]]
const MENU = [
  ["Início", "casa", [["Página inicial", ""]]],
  ["Ferramentas", "ferramenta", [
    ["Todas as ferramentas", "ferramentas/"],
    ["Analisador de hunt", "ferramentas/analisador-hunt/"],
    ["Mapa de Tasks", "ferramentas/task-map/"],
    ["Imbuements", "ferramentas/imbuements/"],
    ["Roda do Destino", "roda-do-destino/"],
  ]],
  ["Guias", "livro", [["Guias por vocação", "guias/"]]],
];

/* ---------- Cabeçalho (grande, estilo capa) ---------- */
function montarTopo() {
  const yt = CONFIG.youtube
    ? `<a class="rede-topo" href="${CONFIG.youtube}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${ICONES.youtube}</a>`
    : `<span class="rede-topo off" title="YouTube em breve" aria-label="YouTube em breve">${ICONES.youtube}</span>`;
  const cab = document.createElement("header");
  cab.className = "cabecalho";
  cab.innerHTML = `
    <div class="cab-in">
      <div class="cab-barra">
        <button class="btn-menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="lateral">${ICONES.menu}</button>
        <div class="topo-dir">
          <a class="selo-live" href="${urlTwitch}" target="_blank" rel="noopener">AO VIVO</a>
          ${yt}
          <a class="rede-topo" href="${urlTwitch}" target="_blank" rel="noopener" aria-label="Twitch" title="Twitch">${ICONES.twitch}</a>
          <a class="btn-roda" href="${raiz}roda-do-destino/" title="Roda do Destino">${ICONES.roda}<span>Roda do Destino</span></a>
          <div class="conta" id="conta"></div>
        </div>
      </div>
      <a class="cab-marca" href="${raiz}" aria-label="oPotiguarTV, página inicial">
        <span class="cab-avatar">
          <img src="${raiz}assets/avatar.webp" alt="" width="200" height="200">
          <span class="cab-live">LIVE</span>
        </span>
        <span class="cab-nome">oPotiguar<b>TV</b></span>
      </a>
      <p class="cab-sub">Lives, hunts, guias e ferramentas do mundo de Tibia e RubinOT.</p>
    </div>`;
  document.body.prepend(cab);
}

/* ---------- Menu lateral (vazado, em grupos) ---------- */
function montarLateral() {
  const aqui = location.pathname.replace(/index\.html$/, "");
  let fechados = [];
  try { fechados = JSON.parse(localStorage.getItem("opotiguar-menu")) || []; } catch (e) {}

  const grupos = MENU.map(([titulo, icone, itens]) => {
    const links = itens.map(([nome, href]) => {
      const ativo = new URL(raiz + href, location.href).pathname === aqui;
      return `<a href="${raiz}${href}"${ativo ? ' class="ativo" aria-current="page"' : ""}>${nome}</a>`;
    }).join("");
    const aberto = !fechados.includes(titulo);
    return `
      <div class="grupo-menu${aberto ? "" : " fechado"}">
        <button class="grupo-topo" aria-expanded="${aberto}" data-grupo="${titulo}">
          <span class="grupo-icone">${ICONES[icone]}</span><span>${titulo}</span>
          <svg class="seta" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="grupo-itens">${links}</div>
      </div>`;
  }).join("");

  const lateral = document.createElement("nav");
  lateral.className = "lateral";
  lateral.id = "lateral";
  lateral.setAttribute("aria-label", "Menu do site");
  lateral.innerHTML = grupos;

  // Coloca menu + conteúdo lado a lado, abaixo do cabeçalho
  const main = document.querySelector("main");
  const layout = document.createElement("div");
  layout.className = "layout";
  main.before(layout);
  layout.append(lateral, main);
  const fundo = document.createElement("div");
  fundo.className = "lateral-fundo";
  document.body.append(fundo);

  lateral.addEventListener("click", e => {
    const b = e.target.closest(".grupo-topo");
    if (!b) return;
    const g = b.parentElement, fechado = g.classList.toggle("fechado");
    b.setAttribute("aria-expanded", !fechado);
    const t = b.dataset.grupo;
    fechados = fechados.filter(x => x !== t);
    if (fechado) fechados.push(t);
    try { localStorage.setItem("opotiguar-menu", JSON.stringify(fechados)); } catch (e) {}
  });

  const btn = document.querySelector(".btn-menu");
  const alternar = abrir => {
    document.body.classList.toggle("menu-aberto", abrir);
    btn.setAttribute("aria-expanded", abrir);
  };
  btn.addEventListener("click", () => alternar(!document.body.classList.contains("menu-aberto")));
  fundo.addEventListener("click", () => alternar(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") alternar(false); });
}

/* ---------- Rodapé ---------- */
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

/* ---------- Login com a Twitch ----------
   Usa o login oficial da Twitch (a senha nunca passa por este site).
   O acesso fica salvo só neste navegador. */
const CHAVE_CONTA = "opotiguar-twitch";
let usuarioTwitch = null;

function lerConta() { try { return JSON.parse(localStorage.getItem(CHAVE_CONTA)); } catch (e) { return null; } }
function gravarConta(c) { try { c ? localStorage.setItem(CHAVE_CONTA, JSON.stringify(c)) : localStorage.removeItem(CHAVE_CONTA); } catch (e) {} }

function entrarTwitch() {
  if (!CONFIG.twitchClientId) { aviso("O login com a Twitch será ativado em breve."); return; }
  const estado = crypto.getRandomValues(new Uint32Array(4)).join("-");
  try { sessionStorage.setItem("opotiguar-estado", estado); sessionStorage.setItem("opotiguar-voltar", location.href); } catch (e) {}
  const p = new URLSearchParams({
    response_type: "token", client_id: CONFIG.twitchClientId, redirect_uri: urlRaiz,
    scope: "user:read:follows", state: estado, force_verify: "false",
  });
  location.href = "https://id.twitch.tv/oauth2/authorize?" + p;
}

async function sairTwitch() {
  const c = lerConta();
  gravarConta(null);
  usuarioTwitch = null;
  if (c && CONFIG.twitchClientId) {
    fetch("https://id.twitch.tv/oauth2/revoke", { method: "POST", body: new URLSearchParams({ client_id: CONFIG.twitchClientId, token: c.token }) }).catch(() => {});
  }
  desenharConta();
}

async function apiTwitch(caminho, token) {
  const r = await fetch("https://api.twitch.tv/helix/" + caminho, { headers: { "Client-Id": CONFIG.twitchClientId, Authorization: "Bearer " + token } });
  if (!r.ok) throw new Error(r.status);
  return (await r.json()).data || [];
}

async function iniciarConta() {
  // 1) Voltando do login da Twitch?
  if (location.hash.includes("access_token=")) {
    const h = new URLSearchParams(location.hash.slice(1));
    let estado = null, voltar = null;
    try { estado = sessionStorage.getItem("opotiguar-estado"); voltar = sessionStorage.getItem("opotiguar-voltar"); sessionStorage.removeItem("opotiguar-estado"); } catch (e) {}
    history.replaceState(null, "", location.pathname + location.search);
    if (estado && h.get("state") === estado) {
      gravarConta({ token: h.get("access_token") });
      if (voltar && voltar.split("#")[0] !== location.href.split("#")[0]) { location.replace(voltar); return; }
    }
  }
  // 2) Confere se o acesso salvo ainda vale e busca nome e foto
  const c = lerConta();
  if (c && c.token && CONFIG.twitchClientId) {
    try {
      const v = await fetch("https://id.twitch.tv/oauth2/validate", { headers: { Authorization: "OAuth " + c.token } });
      if (!v.ok) throw new Error("expirado");
      const info = await v.json();
      if (!c.nome || c.id !== info.user_id) {
        const [u] = await apiTwitch("users?id=" + info.user_id, c.token);
        Object.assign(c, { id: info.user_id, login: u.login, nome: u.display_name, foto: u.profile_image_url });
      }
      try {
        if (!c.canalId) { const [canal] = await apiTwitch("users?login=" + CONFIG.canalTwitch, c.token); c.canalId = canal && canal.id; }
        if (c.canalId) c.segue = (await apiTwitch("channels/followed?user_id=" + c.id + "&broadcaster_id=" + c.canalId, c.token)).length > 0;
      } catch (e) {}
      gravarConta(c);
      usuarioTwitch = c;
    } catch (e) { gravarConta(null); }
  }
  desenharConta();
}

function desenharConta() {
  const caixa = document.getElementById("conta");
  if (!caixa) return;
  const u = usuarioTwitch;
  if (!u) {
    caixa.innerHTML = `<button class="btn-entrar" id="btnEntrar">${ICONES.twitch}<span>Entrar com a Twitch</span></button>`;
    caixa.querySelector("#btnEntrar").addEventListener("click", entrarTwitch);
    return;
  }
  const foto = u.foto ? `<img src="${escTexto(u.foto)}" alt="">` : `<span class="sem-foto">${escTexto((u.nome || "?")[0])}</span>`;
  caixa.innerHTML = `
    <button class="usuario" id="btnUsuario" aria-expanded="false">${foto}<span>${escTexto(u.nome)}</span></button>
    <div class="usuario-menu" id="menuUsuario" hidden>
      <div class="usuario-info"><b>${escTexto(u.nome)}</b><small>${u.segue ? "Você segue o canal ✓" : "Você ainda não segue o canal"}</small></div>
      ${u.segue ? "" : `<a href="${urlTwitch}" target="_blank" rel="noopener">Seguir na Twitch</a>`}
      <button id="btnSair">Sair</button>
    </div>`;
  const btn = caixa.querySelector("#btnUsuario"), menu = caixa.querySelector("#menuUsuario");
  btn.addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", !menu.hidden); });
  document.addEventListener("click", e => { if (!caixa.contains(e.target)) { menu.hidden = true; btn.setAttribute("aria-expanded", false); } });
  caixa.querySelector("#btnSair").addEventListener("click", sairTwitch);
}

function aviso(texto) {
  let t = document.querySelector(".aviso");
  if (!t) { t = document.createElement("div"); t.className = "aviso"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = texto;
  t.classList.add("on");
  clearTimeout(aviso.tempo);
  aviso.tempo = setTimeout(() => t.classList.remove("on"), 3500);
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
  if (!CONFIG.videos.length) {
    lista.innerHTML = Array.from({ length: 3 }, () => `
      <div class="video">
        <div class="thumb">${ICONES.play}</div>
        <div class="info"><h3>Vídeo em breve</h3><span>Novos conteúdos chegando</span></div>
      </div>`).join("");
    return;
  }
  lista.innerHTML = CONFIG.videos.slice(0, 6).map(v => `
    <a class="video" href="https://www.youtube.com/watch?v=${escTexto(v.id)}" target="_blank" rel="noopener">
      <div class="thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${escTexto(v.id)}/hqdefault.jpg"></div>
      <div class="info"><h3>${escTexto(v.titulo)}</h3><span>${escTexto(v.tipo || "Vídeo")}</span></div>
    </a>`).join("");
}

/* ---------- Links ---------- */
function preencherLinks() {
  document.querySelectorAll("[data-link='twitch']").forEach(a => { a.href = urlTwitch; });
  document.querySelectorAll("[data-link='rubinot']").forEach(a => { a.href = CONFIG.rubinot; });
  document.querySelectorAll("[data-link='youtube']").forEach(a => {
    if (CONFIG.youtube) { a.href = CONFIG.youtube; }
    else { a.removeAttribute("href"); a.style.opacity = ".55"; a.style.pointerEvents = "none"; const s = a.querySelector("span"); if (s) s.textContent = "em breve"; }
  });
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
montarLateral();
montarRodape();
montarPlayer();
montarVideos();
preencherLinks();
ativarFiltros();
iniciarConta();
checarLive();
setInterval(() => { if (!statusPeloPlayer) checarLive(); }, 120000);
