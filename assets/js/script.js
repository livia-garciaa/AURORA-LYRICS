// Horários copiados do SRT enviado para este trecho de Aurora.
// O áudio não é reproduzido nem incluído no projeto: a página apresenta apenas as legendas.
const cues = [
    { start: 550, end: 7920, text: "O temporal me leva pra casa", scene: "aurora-faint" },
    { start: 8690, end: 16080, text: "Entre no meu corpo, seja água, seja fogo", scene: "aurora-faint" },
    { start: 16130, end: 22760, text: "Eu só quero ser feliz de novo", scene: "aurora-faint" },
    { start: 22810, end: 30160, text: "E se amanhã eu não voltar, meu bem, você me espera", scene: "aurora-faint" },
    { start: 30210, end: 38340, text: "Já tive medo, mas eu sei também, o tempo não erra", scene: "aurora-faint" },
    { start: 38390, end: 39520, text: "Tudo que eu perdi", scene: "aurora-faint" },
    { start: 39570, end: 45520, text: "É o que eu mais sou agora", scene: "aurora-faint" },
    { start: 45570, end: 48060, text: "Na noite é que você", scene: "pre-aurora" },
    { start: 48110, end: 54460, text: "Consegue ver a aurora", scene: "aurora" }
];
const lyric = document.getElementById("lyric");
const wave = document.getElementById("wave");
const startHint = document.getElementById("startHint");
let eventTimers = [];
let running = false;
let sequenceStart = 0;
function clearSequenceTimers() {
    eventTimers.forEach((timerId) => window.clearTimeout(timerId));
    eventTimers = [];
}
function setScene(sceneName) {
    document.body.dataset.scene = sceneName;
}
function showCue(cue) {
    if (!running)
        return;
    lyric.classList.remove("show");
    lyric.textContent = "";
    void lyric.offsetWidth;
    lyric.textContent = cue.text;
    lyric.classList.add("show");
}
function hideCue() {
    if (!running)
        return;
    lyric.classList.remove("show");
    lyric.textContent = "";
}
function finishSequence() {
    clearSequenceTimers();
    running = false;
    document.body.classList.remove("playing");
    // A aurora permanece totalmente iluminada depois que as legendas terminam.
    setScene("aurora");
}
function scheduleSequence() {
    sequenceStart = performance.now();
    cues.forEach((cue) => {
        eventTimers.push(window.setTimeout(() => {
            showCue(cue);
            setScene(cue.scene);
        }, Math.max(0, cue.start - (performance.now() - sequenceStart))));
        eventTimers.push(window.setTimeout(() => hideCue(), Math.max(0, cue.end - (performance.now() - sequenceStart))));
    });
    // A aurora só ganha intensidade na última legenda; os horários do SRT não mudam.
    const finalEnd = cues[cues.length - 1].end;
    eventTimers.push(window.setTimeout(finishSequence, Math.max(0, finalEnd - (performance.now() - sequenceStart)) + 5100));
}
function startSequence() {
    if (running)
        return;
    clearSequenceTimers();
    running = true;
    document.body.classList.add("playing");
    lyric.classList.remove("show");
    lyric.textContent = "";
    setScene("aurora-faint");
    scheduleSequence();
}
// A pessoa pode iniciar pelo botão, tocando na página ou usando Espaço.
startHint.addEventListener("click", startSequence);
document.addEventListener("keydown", (event) => {
    if (event.code !== "Space" || event.repeat)
        return;
    if (event.target.closest("a, button, input, textarea, select"))
        return;
    event.preventDefault();
    startSequence();
});
document.addEventListener("pointerdown", (event) => {
    if (running || event.target.closest("a, button, input, textarea, select"))
        return;
    startSequence();
}, { passive: true });
// Campo de estrelas com posições estáveis a cada carregamento.
const stars = document.getElementById("stars");
let seed = 2307;
function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
}
for (let i = 0; i < 150; i += 1) {
    const star = document.createElement("span");
    star.className = `star${i % 14 === 0 ? " large" : ""}`;
    star.style.left = `${(random() * 100).toFixed(2)}%`;
    star.style.top = `${(random() * 100).toFixed(2)}%`;
    star.style.setProperty("--opacity", (0.25 + random() * 0.68).toFixed(2));
    star.style.setProperty("--twinkle", `${(2.3 + random() * 4.7).toFixed(2)}s`);
    star.style.setProperty("--delay", `${(-random() * 5).toFixed(2)}s`);
    stars.appendChild(star);
}
// Barras decorativas do visualizador, sem reprodução de áudio.
for (let i = 0; i < 67; i += 1) {
    const bar = document.createElement("span");
    bar.className = "bar";
    const height = 4 + Math.abs(Math.sin(i * 1.71) * Math.cos(i * 0.37)) * 27;
    bar.style.setProperty("--h", `${height}px`);
    bar.style.setProperty("--speed", `${0.32 + (i % 7) * 0.1}s`);
    bar.style.setProperty("--delay", `${(i % 13) * -0.07}s`);
    wave.appendChild(bar);
}
