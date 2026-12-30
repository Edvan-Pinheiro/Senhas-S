const STORAGE_KEY = "senhas_s_state_v2";

const panel = document.getElementById("main-panel");
const currentNumberElement = document.getElementById("current-number");
const badgeElement = document.getElementById("ticket-badge");
const guicheLabelElement = document.getElementById("guiche-atual");
const horarioSenhaElement = document.getElementById("horario-senha");
const dataAtualElement = document.getElementById("data-atual");
const horasElement = document.getElementById("horas");
const ultima1Element = document.getElementById("ultimaSenhaNumero");
const ultima2Element = document.getElementById("ultimaSenhaNumero2");
const ultima3Element = document.getElementById("ultimaSenhaNumero3");

const btnNormal = document.getElementById("btn-normal");
const btnPreferencial = document.getElementById("btn-preferencial");
const btnVoltar = document.getElementById("btn-voltar");
const btnRepetir = document.getElementById("btn-repetir");
const btnSom = document.getElementById("btn-som");
const btnZerar = document.getElementById("btn-zerar");
const selectGuiche = document.getElementById("select-guiche");

const audio = new Audio("midias/ss.wav");
audio.preload = "auto";
let audioCtx = null;

function pad2(num) {
  return String(num).padStart(2, "0");
}

function pad3(num) {
  return String(num).padStart(3, "0");
}

function formatTime(date) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

function formatDate(date) {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

let state = {
  comum: 0,
  preferencial: 0,
  guiche: "01",
  soundEnabled: true,
  current: null,
  history: [],
  stack: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      state.comum = Number.isInteger(parsed.comum) ? Math.max(0, parsed.comum) : 0;
      state.preferencial = Number.isInteger(parsed.preferencial) ? Math.max(0, parsed.preferencial) : 0;
      state.guiche = typeof parsed.guiche === "string" ? parsed.guiche : "01";
      state.soundEnabled = parsed.soundEnabled !== false;
      state.current = parsed.current || null;
      state.history = Array.isArray(parsed.history) ? parsed.history.slice(0, 3) : [];
      state.stack = Array.isArray(parsed.stack) ? parsed.stack.slice(-100) : [];
    }
  } catch {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function playFallbackBell() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    const notes = [880, 659.25];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.12, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.28);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.3);
    });
  } catch {}
}

function playSound() {
  if (!state.soundEnabled) return;
  try {
    audio.currentTime = 0;
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => playFallbackBell());
    }
  } catch {
    playFallbackBell();
  }
}

function triggerAnimation() {
  panel.classList.remove("animation");
  void panel.offsetWidth;
  panel.classList.add("animation");
}

function render() {
  selectGuiche.value = state.guiche;
  guicheLabelElement.textContent = `Guiche ${state.guiche}`;
  btnSom.setAttribute("aria-pressed", String(state.soundEnabled));
  btnSom.textContent = state.soundEnabled ? "Som: Ativo" : "Som: Mudo";

  if (state.current) {
    const isPref = state.current.type === "preferencial";
    panel.classList.toggle("is-pref", isPref);
    badgeElement.textContent = isPref ? "ATENDIMENTO PREFERENCIAL" : "ATENDIMENTO COMUM";
    currentNumberElement.textContent = state.current.code;
    horarioSenhaElement.textContent = `Hora chamada: ${state.current.time} (Guiche ${state.current.guiche})`;
    btnRepetir.disabled = false;
  } else {
    panel.classList.remove("is-pref");
    badgeElement.textContent = "AGUARDANDO CHAMADA";
    currentNumberElement.textContent = "---";
    horarioSenhaElement.textContent = "Pressione uma tecla ou use os botoes abaixo";
    btnRepetir.disabled = true;
  }

  btnVoltar.disabled = state.stack.length === 0;
  ultima1Element.textContent = state.history[0] || "---";
  ultima2Element.textContent = state.history[1] || "---";
  ultima3Element.textContent = state.history[2] || "---";
}

function callTicket(type) {
  if (state.current) {
    state.stack.push({
      current: state.current,
      history: state.history.slice(),
      comum: state.comum,
      preferencial: state.preferencial
    });
    state.history.unshift(state.current.code);
    state.history = state.history.slice(0, 3);
  } else {
    state.stack.push({
      current: null,
      history: state.history.slice(),
      comum: state.comum,
      preferencial: state.preferencial
    });
  }

  let code;
  if (type === "preferencial") {
    state.preferencial += 1;
    code = `P${pad3(state.preferencial)}`;
  } else {
    state.comum += 1;
    code = pad3(state.comum);
  }

  state.current = {
    code,
    type,
    guiche: state.guiche,
    time: formatTime(new Date())
  };

  saveState();
  render();
  triggerAnimation();
  playSound();
}

function senhaComum() {
  callTicket("comum");
}

function senhaPreferencial() {
  callTicket("preferencial");
}

function voltarSenhaComum() {
  if (state.stack.length === 0) return;
  const prev = state.stack.pop();
  state.current = prev.current;
  state.history = prev.history;
  state.comum = prev.comum;
  state.preferencial = prev.preferencial;
  saveState();
  render();
  triggerAnimation();
}

function repetirChamada() {
  if (!state.current) return;
  state.current.time = formatTime(new Date());
  state.current.guiche = state.guiche;
  saveState();
  render();
  triggerAnimation();
  playSound();
}

function zerarPainel() {
  state.comum = 0;
  state.preferencial = 0;
  state.current = null;
  state.history = [];
  state.stack = [];
  saveState();
  render();
}

function updateClock() {
  const agora = new Date();
  horasElement.textContent = formatTime(agora);
  dataAtualElement.textContent = formatDate(agora);
}

btnNormal.addEventListener("click", senhaComum);
btnPreferencial.addEventListener("click", senhaPreferencial);
btnVoltar.addEventListener("click", voltarSenhaComum);
btnRepetir.addEventListener("click", repetirChamada);
btnZerar.addEventListener("click", zerarPainel);

btnSom.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  render();
});

selectGuiche.addEventListener("change", () => {
  state.guiche = selectGuiche.value;
  saveState();
  render();
});

document.addEventListener("keydown", (event) => {
  if (event.target && ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName)) return;
  if (event.code === "ArrowUp") {
    event.preventDefault();
    senhaComum();
  } else if (event.code === "ArrowDown") {
    event.preventDefault();
    voltarSenhaComum();
  } else if (event.code === "ArrowRight") {
    event.preventDefault();
    senhaPreferencial();
  } else if (event.code === "Space" && (!event.target || event.target.tagName !== "BUTTON")) {
    event.preventDefault();
    repetirChamada();
  }
});

loadState();
updateClock();
setInterval(updateClock, 1000);
render();
