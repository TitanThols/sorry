/* ============================================================
   ✏️  PERSONALISE HERE
   ============================================================ */
const CONFIG = {
  herName: "Burgerr",   // her name (or a pet name)
  myName: "Me",         // your name
  letter: [
    "I know what I have done, and I know how much it hurt you. But I fully accept my mistake.",
    "I will not make a blunder like this ever again, I promise.",
    "I understand what you are thinking, and I just wanted to say u don't have to worry. Nothing like this will happen again.",
    "I miss youu and I love u so muchhhh ammuuuu 💗",
    "I know u don't wanna kiss me for now, but I will… ummmmmmmmma 😘",
  ],
  noTexts: [
    "No", "Are you sure? 🥺", "Please? 🙏", "Think again! 💭",
    "Pretty please? 🌹", "I'll buy you food 🍫", "Don't do this 😭",
    "You can't catch me 😜", "Just say yes 💕",
  ],
};

/* ============================================================ */
const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-her]").forEach((el) => (el.textContent = CONFIG.herName));
document.querySelectorAll("[data-me]").forEach((el) => (el.textContent = CONFIG.myName));

function showScene(id) {
  document.querySelectorAll(".scene").forEach((s) => s.classList.toggle("active", s.id === id));
}

/* ---------------- Canvas: stars, floating hearts, bursts ---------------- */
// two layers: the sky behind the page, and bursts drawn on top of everything
const canvases = [$("#sky"), $("#fx")];
const skyCtx = canvases[0].getContext("2d");
const fxCtx = canvases[1].getContext("2d");
let ctx = skyCtx; // the layer the draw helpers paint on
let W = 0, H = 0, DPR = 1;
let stars = [], floaters = [], bursts = [], shooting = [];
let celebrating = false;

const HEART_COLORS = ["#ff6b9d", "#ff3d7f", "#ffc2d6", "#ff8fab", "#e3124f", "#ffd1dc"];
const rand = (a, b) => Math.random() * (b - a) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  for (const cv of canvases) {
    cv.width = W * DPR;
    cv.height = H * DPR;
    cv.getContext("2d").setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  stars = Array.from({ length: Math.round((W * H) / 5000) }, () => ({
    x: rand(0, W), y: rand(0, H), r: rand(0.3, 1.5),
    speed: rand(0.5, 2), phase: rand(0, Math.PI * 2),
  }));
}

function makeFloater(initial = false) {
  return {
    teddy: Math.random() < 0.12,
    x: rand(0, W),
    y: initial ? rand(0, H) : H + 30,
    size: rand(8, 22),
    vy: rand(0.3, 1.1),
    sway: rand(0.5, 1.6),
    phase: rand(0, Math.PI * 2),
    color: pick(HEART_COLORS),
    alpha: rand(0.25, 0.7),
  };
}

function drawHeart(x, y, size, color, alpha = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size / 30, size / 30);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.bezierCurveTo(-6, -18, -30, -10, 0, 16);
  ctx.bezierCurveTo(30, -10, 6, -18, 0, -6);
  ctx.fill();
  ctx.restore();
}

function drawEmoji(ch, x, y, size, alpha, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(ch, 0, 0);
  ctx.restore();
}
const drawTeddy = (x, y, size, alpha, rot) => drawEmoji("🧸", x, y, size, alpha, rot);

function emojiBurst(x, y, emojis, count = 20, power = 7) {
  const start = bursts.length;
  burst(x, y, count, power);
  for (let i = start; i < bursts.length; i++) {
    bursts[i].emoji = pick(emojis);
    bursts[i].size *= 1.6;
    bursts[i].decay *= 0.7;
  }
}

function burst(x, y, count = 30, power = 6, onTop = true) {
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2);
    const v = rand(power * 0.3, power);
    bursts.push({
      x, y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 2,
      size: rand(8, 20),
      color: pick(HEART_COLORS),
      life: 1,
      decay: rand(0.008, 0.018),
      rot: rand(-0.5, 0.5),
      vr: rand(-0.06, 0.06),
      onTop,
    });
  }
}

let t = 0;
function frame() {
  t += 0.016;
  skyCtx.clearRect(0, 0, W, H);
  fxCtx.clearRect(0, 0, W, H);
  ctx = skyCtx;

  for (const s of stars) {
    const a = 0.35 + 0.65 * Math.abs(Math.sin(t * s.speed + s.phase));
    ctx.globalAlpha = a;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const target = celebrating ? 70 : 22;
  while (floaters.length < target) floaters.push(makeFloater(floaters.length < 22 && t < 0.1));
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i];
    f.y -= f.vy * (celebrating ? 1.8 : 1);
    const fx = f.x + Math.sin(t * f.sway + f.phase) * 18;
    const rot = Math.sin(t + f.phase) * 0.3;
    if (f.teddy) drawTeddy(fx, f.y, f.size * 1.6, Math.min(f.alpha + 0.25, 0.9), rot);
    else drawHeart(fx, f.y, f.size, f.color, f.alpha, rot);
    if (f.y < -40) floaters[i] = makeFloater();
  }

  // shooting stars
  if (Math.random() < 0.004) {
    shooting.push({ x: rand(0, W * 0.7), y: rand(0, H * 0.35), vx: rand(7, 11), vy: rand(2.5, 4.5), life: 1 });
  }
  for (let i = shooting.length - 1; i >= 0; i--) {
    const s = shooting[i];
    s.x += s.vx; s.y += s.vy; s.life -= 0.018;
    if (s.life <= 0) { shooting.splice(i, 1); continue; }
    const tail = 14;
    const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail);
    grad.addColorStop(0, `rgba(255,255,255,${s.life})`);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail);
    ctx.stroke();
  }

  for (let i = bursts.length - 1; i >= 0; i--) {
    const p = bursts[i];
    ctx = p.onTop ? fxCtx : skyCtx;
    p.vy += 0.09;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= p.decay;
    if (p.life <= 0) { bursts.splice(i, 1); continue; }
    if (p.emoji) drawEmoji(p.emoji, p.x, p.y, p.size, Math.max(p.life, 0), p.rot);
    else drawHeart(p.x, p.y, p.size, p.color, Math.max(p.life, 0), p.rot);
  }

  requestAnimationFrame(frame);
}

resize();
window.addEventListener("resize", resize);
requestAnimationFrame(frame);

// little heart sparkle wherever she taps
window.addEventListener("pointerdown", (e) => burst(e.clientX, e.clientY, 8, 3.5));

/* ---------------- Scene 1: Envelope ---------------- */
const envelope = $("#envelope");
let opened = false;
async function openEnvelope() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  Music.start();
  updateMusicButton();
  const r = envelope.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 40, 7);
  await sleep(1900);
  showScene("scene-letter");
  await sleep(700);
  typeLetter();
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

/* ---------------- Scene 2: Typewriter letter ---------------- */
let skip = reduceMotion;
$("#letter").addEventListener("click", () => (skip = true));

async function typeLetter() {
  const box = $("#lines");
  for (const line of CONFIG.letter) {
    const p = document.createElement("p");
    p.className = "typing";
    box.appendChild(p);
    if (skip) {
      p.textContent = line;
    } else {
      for (const ch of line) {
        if (skip) { p.textContent = line; break; }
        p.textContent += ch;
        await sleep(",.!?—".includes(ch) ? 260 : 34);
      }
      if (!skip) await sleep(450);
    }
    p.classList.remove("typing");
    p.scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (line.includes("😘")) {
      const r = p.getBoundingClientRect();
      emojiBurst(r.right - 30, r.top + r.height / 2, ["😘", "💋", "💗"], 26);
    }
  }
  $("#skip-hint").style.opacity = 0;
  const btn = $("#to-question");
  btn.classList.remove("hidden");
  btn.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

$("#to-question").addEventListener("click", (e) => {
  e.stopPropagation();
  showScene("scene-question");
});

/* ---------------- Scene 3: Question (the No button runs away) ---------------- */
const yesBtn = $("#yes");
const noBtn = $("#no");
let noCount = 0;
let yesScale = 1;

function dodge(e) {
  if (e) e.preventDefault();
  const rect = noBtn.getBoundingClientRect();
  if (noBtn.style.position !== "fixed") {
    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
    noBtn.offsetWidth; // flush so the first jump animates
  }
  noCount++;
  noBtn.textContent = CONFIG.noTexts[noCount % CONFIG.noTexts.length];
  sorryTeddy.classList.add("sad", "crying");

  const w = noBtn.offsetWidth, h = noBtn.offsetHeight, pad = 16;
  const yr = yesBtn.getBoundingClientRect();
  let x, y, tries = 0;
  do {
    x = rand(pad, W - w - pad);
    y = rand(pad, H - h - pad);
    tries++;
  } while (
    tries < 30 &&
    (Math.hypot(x - rect.left, y - rect.top) < 120 ||               // move far enough
     (x < yr.right + 20 && x + w > yr.left - 20 && y < yr.bottom + 20 && y + h > yr.top - 20)) // don't cover Yes
  );
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  yesScale = Math.min(yesScale + 0.12, 1.9);
  yesBtn.style.setProperty("--s", yesScale);
}
// the teddy cheers up when she goes for "Yes"
const sorryTeddy = $("#sorry-teddy");
const cheerUp = () => sorryTeddy.classList.remove("sad", "crying");
const sadAgain = () => sorryTeddy.classList.add("sad");
yesBtn.addEventListener("mouseenter", cheerUp);
yesBtn.addEventListener("focus", cheerUp);
yesBtn.addEventListener("mouseleave", sadAgain);
yesBtn.addEventListener("blur", sadAgain);

noBtn.addEventListener("mouseenter", dodge);
noBtn.addEventListener("touchstart", dodge, { passive: false });
noBtn.addEventListener("click", dodge);

/* ---------------- Scene 4: I love you ---------------- */
function buildLoveTitle() {
  const el = $("#iloveyou");
  el.innerHTML = "";
  [..."I Love You"].forEach((ch, i) => {
    const s = document.createElement("span");
    s.style.setProperty("--i", i);
    if (ch === " ") { s.className = "space"; s.innerHTML = "&nbsp;"; }
    else s.textContent = ch;
    el.appendChild(s);
  });
}

let fireworks;
yesBtn.addEventListener("click", () => {
  noBtn.style.display = "none";
  buildLoveTitle();
  showScene("scene-love");
  celebrating = true;

  for (let i = 0; i < 4; i++) {
    setTimeout(() => burst(W / 2 + rand(-80, 80), H / 2 + rand(-60, 60), 60, 10, false), i * 220);
  }
  clearInterval(fireworks);
  fireworks = setInterval(() => burst(rand(W * 0.1, W * 0.9), rand(H * 0.1, H * 0.6), 35, 7, false), 900);
});

$("#replay").addEventListener("click", () => location.reload());

/* ---------------- Music toggle ---------------- */
const musicBtn = $("#music-toggle");
function updateMusicButton(on = Music.enabled) {
  musicBtn.classList.toggle("playing", on);
  musicBtn.classList.toggle("off", !on);
}
musicBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  updateMusicButton(Music.toggle());
});
