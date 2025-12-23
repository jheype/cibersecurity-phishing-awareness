/* 
  Educational simulation only.
  - No network calls
  - No credential persistence
  - Logs only local training events
*/

const state = {
  mode: "training",
  score: 0,
  events: []
};

const el = {
  modePill: document.getElementById("modePill"),
  modeText: document.getElementById("modeText"),
  scoreValue: document.getElementById("scoreValue"),
  scoreHint: document.getElementById("scoreHint"),
  eventLog: document.getElementById("eventLog"),
  checklist: document.getElementById("checklist"),
  loginForm: document.getElementById("loginForm"),
  toggleModeBtn: document.getElementById("toggleModeBtn"),
  suspiciousLinkBtn: document.getElementById("suspiciousLinkBtn"),
  reportBtn: document.getElementById("reportBtn"),
  userInput: document.getElementById("userInput"),
  passInput: document.getElementById("passInput"),
  mfaInput: document.getElementById("mfaInput")
};

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function addEvent(type, message, details = "") {
  const item = { ts: nowTime(), type, message, details };
  state.events.unshift(item);

  // Console log for transparency
  console.log(`[AwarenessLab] ${item.ts} | ${type}: ${message}`, details);

  renderEvents();
}

function renderEvents() {
  el.eventLog.innerHTML = "";
  if (state.events.length === 0) {
    const empty = document.createElement("div");
    empty.className = "logItem";
    empty.textContent = "Sem eventos ainda. Interaja com a simulação.";
    el.eventLog.appendChild(empty);
    return;
  }

  state.events.slice(0, 20).forEach((ev) => {
    const box = document.createElement("div");
    box.className = "logItem";

    const main = document.createElement("div");
    main.textContent = `${ev.ts} — ${ev.message}`;

    const meta = document.createElement("div");
    meta.className = "logMeta";
    meta.textContent = `${ev.type}${ev.details ? " • " + ev.details : ""}`;

    box.appendChild(main);
    box.appendChild(meta);
    el.eventLog.appendChild(box);
  });
}

function computeScore() {
  const checks = el.checklist.querySelectorAll('input[type="checkbox"]');
  let score = 0;
  checks.forEach((c) => {
    if (c.checked) score += 20;
  });
  state.score = score;
  renderScore();
}

function renderScore() {
  el.scoreValue.textContent = String(state.score);

  if (state.score === 0) {
    el.scoreHint.textContent = "Marque os itens acima para avaliar o risco.";
  } else if (state.score <= 40) {
    el.scoreHint.textContent = "Baixo a moderado: ainda pode ser fraude. Verifique URL e contexto.";
  } else if (state.score <= 80) {
    el.scoreHint.textContent = "Alto: há fortes sinais de phishing. Evite clicar e reporte.";
  } else {
    el.scoreHint.textContent = "Muito alto: comportamento típico de golpe. Interrompa e reporte imediatamente.";
  }
}

function setMode(mode) {
  state.mode = mode;

  if (mode === "training") {
    el.modeText.textContent = "Modo Treinamento";
    el.modePill.querySelector(".dot").style.background = "rgba(0,255,140,0.9)";
    el.modePill.querySelector(".dot").style.boxShadow = "0 0 18px rgba(0,255,140,0.45)";
    el.suspiciousLinkBtn.textContent = 'Abrir “link urgente”';
    addEvent("mode", "Modo alterado para Treinamento", "Mensagens neutras e educativas");
  } else {
    el.modeText.textContent = "Modo Pressão (simulação)";
    el.modePill.querySelector(".dot").style.background = "rgba(255, 70, 120, 0.95)";
    el.modePill.querySelector(".dot").style.boxShadow = "0 0 18px rgba(255, 70, 120, 0.45)";
    el.suspiciousLinkBtn.textContent = 'Mensagem “urgente” (simulada)';
    addEvent("mode", "Modo alterado para Pressão", "Simula urgência/ameaça (sem coleta de dados)");
  }
}

function toggleMode() {
  setMode(state.mode === "training" ? "pressure" : "training");
}

function handleSuspiciousLink() {
  if (state.mode === "training") {
    addEvent(
      "interaction",
      "Você clicou em um link de teste",
      "Em golpes reais, isso pode levar a páginas maliciosas ou downloads"
    );
    alert(
      "Simulação: em um golpe real, um link assim poderia te levar a um domínio parecido com o original.\n\n" +
      "Boas práticas:\n- Verifique o domínio\n- Não use links recebidos por mensagem\n- Prefira acessar digitando a URL manualmente"
    );
  } else {
    addEvent(
      "interaction",
      "Você clicou em uma mensagem com urgência (simulada)",
      "Pressão emocional é um sinal clássico de phishing"
    );
    alert(
      "SIMULAÇÃO DE PRESSÃO:\n\n" +
      "“Sua conta será bloqueada em 5 minutos. Confirme agora.”\n\n" +
      "Isso é uma red flag. Em caso real:\n- Pare\n- Verifique por canais oficiais\n- Reporte para o time de segurança"
    );

    // Auto-mark urgency checkbox to reinforce learning
    const urgency = el.checklist.querySelector('input[data-flag="urgency"]');
    if (urgency && !urgency.checked) {
      urgency.checked = true;
      computeScore();
      addEvent("learning", "Red flag marcada automaticamente", "Urgência/ameaça");
    }
  }
}

function handleReport() {
  addEvent("report", "Você reportou a suspeita (simulação)", "Boa prática: reporte em vez de interagir");
  alert(
    "Ótimo. Em ambiente real, reporte ao time responsável.\n\n" +
    "Checklist rápido:\n- Não clique em links\n- Não informe credenciais\n- Verifique domínio/remetente\n- Ative MFA resistente a phishing (FIDO2/WebAuthn)"
  );
}

function handleLoginSubmit(e) {
  e.preventDefault();

  // Read values but do not store them; immediately discard
  const u = el.userInput.value.trim();
  const pLen = el.passInput.value.length;
  const m = el.mfaInput.value.trim();

  addEvent(
    "form",
    "Tentativa de login na simulação",
    `Usuário: "${u || "(vazio)"}" • Senha: ${pLen ? pLen + " chars" : "vazio"} • MFA: ${m ? "preenchido" : "vazio"}`
  );

  // Clear sensitive fields promptly
  el.passInput.value = "";
  el.mfaInput.value = "";

  // Educational message
  if (state.mode === "pressure") {
    addEvent("learning", "Alerta: pedido de credenciais sob pressão", "Em golpes reais, isso seria captura");
    alert(
      "Simulação:\n\n" +
      "Em um golpe real, essa etapa serviria para capturar credenciais.\n" +
      "Aqui, os campos foram limpos e nada foi enviado.\n\n" +
      "Recomendação: pare, valide o contexto e reporte."
    );
  } else {
    alert(
      "Simulação concluída.\n\n" +
      "Nada foi enviado e os campos sensíveis foram limpos.\n" +
      "Use a checklist para revisar os sinais de phishing."
    );
  }
}

function init() {
  // Checklist listeners
  el.checklist.addEventListener("change", () => {
    computeScore();
    addEvent("checklist", "Checklist atualizada", `Pontuação: ${state.score}`);
  });

  el.toggleModeBtn.addEventListener("click", toggleMode);
  el.suspiciousLinkBtn.addEventListener("click", handleSuspiciousLink);
  el.reportBtn.addEventListener("click", handleReport);
  el.loginForm.addEventListener("submit", handleLoginSubmit);

  renderEvents();
  computeScore();
  setMode("training");
}

init();
