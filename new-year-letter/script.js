// Functionality only. Edit words in config.js instead.
const C = CONFIG, app = document.getElementById("app"), KEY = "letter-unlocked";
const store = (s, k, v) => { try { return v === undefined ? s().getItem(k) : s().setItem(k, v); } catch (e) { return null; } };
const local = () => localStorage, session = () => sessionStorage;
if (location.search === "?reset") try { localStorage.removeItem(KEY); } catch (e) {}
let unlocked = C.reveal.remember && store(local, KEY) === "1", index = 0, choice = null;
const opened = new Set();
const fill = t => t.replaceAll("{to}", C.general.recipient).replaceAll("{from}", C.general.sender);
function el(tag, cls, text, parent) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = fill(text);
  if (parent) parent.append(n);
  return n;
}
const button = (parent, text, fn, cls) => { const b = el("button", cls, text, parent); b.type = "button"; b.onclick = fn; return b; };
if (!C.general.animations) document.documentElement.classList.add("still");
if (C.general.particles) for (let i = 0; i < 12; i++) {
  const d = el("i", "dust", i % 3 ? "•" : "✦", document.body);
  d.style.left = Math.random() * 96 + "%"; d.style.animationDelay = -Math.random() * 18 + "s";
}
function confetti() {
  for (let i = 0; i < 45; i++) {
    const b = el("i", "bit", "", document.body);
    b.style.cssText = `left:${Math.random()*97}%;animation-delay:${Math.random()*.6}s;background:${["#d9b56c","#f6eedc","#b9745a","#8a9a7b"][i%4]}`;
    setTimeout(() => b.remove(), 3400);
  }
}
let toastTimer;
function toast(t) {
  const n = document.getElementById("toast"); n.textContent = t; n.className = "on";
  clearTimeout(toastTimer); toastTimer = setTimeout(() => n.className = "", 1800);
}
// Music
const song = new Audio(C.music.file); song.loop = C.music.loop; song.preload = "auto";
const bar = document.getElementById("audio"), play = document.getElementById("play"), mute = document.getElementById("mute");
song.muted = store(session, "muted") === "1";
let started = false, wanted = store(session, "paused") !== "1";
const icons = () => { play.textContent = song.paused ? "▶" : "❚❚"; mute.textContent = song.muted ? "🔇" : "🔊"; };
function fade() {
  const t0 = Date.now(), ms = C.music.fadeSeconds * 1000 || 1;
  song.volume = 0;
  const timer = setInterval(() => { const p = Math.min(1, (Date.now() - t0) / ms); song.volume = p * C.music.volume; if (p === 1) clearInterval(timer); }, 80);
}
function startMusic() {
  if (started) return;
  started = true; bar.hidden = false;
  if (wanted) { fade(); song.play().catch(() => { started = false; icons(); }); }
  icons();
}
song.onplay = song.onpause = icons;
song.onerror = () => bar.hidden = true;
play.onclick = () => { if (song.paused) { fade(); song.play().catch(() => {}); } else song.pause(); store(session, "paused", song.paused ? "1" : "0"); };
mute.onclick = () => { song.muted = !song.muted; store(session, "muted", song.muted ? "1" : "0"); icons(); };
let ctx;
function rustle() {
  if (!C.general.paperSound || song.muted) return;
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ctx = ctx || new A();
  const buf = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * .04 * (1 - i / d.length);
  const s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.start();
}
// Envelope
function envelope() {
  app.replaceChildren();
  el("h1", "light", C.general.envelopeTitle, app);
  el("p", "light", C.general.envelopeNote, app);
  const env = el("div", "envelope", "", app), letter = el("div", "letter paper", "", env);
  el("h2", "", "Dear {to},", letter);
  el("div", "pocket", "", env); el("div", "seal", C.general.sender[0], env);
  el("p", "light", "Swipe up to open ↑", app);
  let y0 = null, dy = 0, done = false;
  const open = () => { if (done) return; done = true; if (C.music.startOn === "open") startMusic(); rustle(); letter.classList.add("fly"); setTimeout(password, 750); };
  letter.onpointerdown = e => { y0 = e.clientY; dy = 0; letter.setPointerCapture(e.pointerId); letter.classList.remove("back-ease"); };
  letter.onpointermove = e => { if (y0 === null) return; dy = Math.max(-200, Math.min(0, e.clientY - y0)); letter.style.transform = `translateY(${dy}px)`; };
  letter.onpointerup = letter.onpointercancel = e => {
    y0 = null;
    if (e.type === "pointerup" && dy < -110) open(); else { letter.classList.add("back-ease"); letter.style.transform = ""; }
  };
  button(app, "Or tap here to open", open, "link");
}
// Password
function password() {
  app.replaceChildren();
  const box = el("div", "panel paper", "", app);
  el("h2", "", "Just for you", box);
  const input = el("input", "", "", box); input.type = "password"; input.placeholder = "Password"; input.setAttribute("aria-label", "Password"); input.autocapitalize = "off";
  const show = button(box, "Show password", () => { const hide = input.type === "text"; input.type = hide ? "password" : "text"; show.textContent = hide ? "Show password" : "Hide password"; });
  let tries = 0, msg;
  const check = () => {
    if (input.value.trim().toLowerCase() === C.password.value.toLowerCase()) {
      startMusic(); box.classList.add("fly"); setTimeout(() => card(0, 1), 750);
    } else {
      msg.textContent = C.password.wrong[tries++ % C.password.wrong.length];
      box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
    }
  };
  button(box, "Unlock", check);
  input.onkeydown = e => { if (e.key === "Enter") check(); };
  if (C.password.hint) el("small", "", "Hint: " + C.password.hint, box);
  msg = el("p", "", "", box); msg.setAttribute("role", "alert");
}
// Cards
function go(step) {
  if (step < 0 && !unlocked) return toast(C.reveal.lockedMessage);
  const next = index + step;
  if (next >= 0 && next < C.cards.length) { rustle(); card(next, step); }
}
function card(i, dir) {
  index = i;
  const d = C.cards[i], isReveal = d.type === "reveal", data = isReveal ? C.reveal : d;
  if (isReveal) { unlocked = true; if (C.reveal.remember) store(local, KEY, "1"); confetti(); }
  app.replaceChildren();
  const page = el("article", `card paper ${dir > 0 ? "from-right" : "from-left"} ${isReveal ? "reveal" : ""}`, "", app);
  if (data.emoji) el("div", "big", data.emoji, page);
  el("h2", "", data.heading, page);
  (data.text || []).forEach(t => el("p", "", t, page));
  if (d.image) { const img = el("img", "", "", page); img.alt = ""; img.onerror = () => img.remove(); img.src = d.image; }
  if (d.effect === "confetti") confetti();
  if (d.type === "hidden") secrets(page);
  if (d.type === "reaction") reactions(page);
  if (isReveal) button(page, data.button, () => card(0, -1));
  const nav = el("div", "nav", "", app);
  const prev = button(nav, unlocked ? "Back" : "🔒", () => go(-1)); prev.setAttribute("aria-label", "Previous card"); prev.disabled = unlocked && i === 0;
  el("span", "", `${i + 1} of ${C.cards.length}`, nav);
  button(nav, "Next", () => go(1)).disabled = i === C.cards.length - 1;
  let x0 = null, y0;
  page.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; };
  page.onpointerup = e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - y0)) go(dx < 0 ? 1 : -1);
  };
  page.onpointercancel = () => x0 = null;
  page.ondragstart = e => e.preventDefault();
}
document.addEventListener("keydown", e => {
  if (!app.querySelector("article") || document.querySelector("dialog")) return;
  if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1);
});
function secrets(page) {
  const row = el("div", "row", "", page);
  C.hidden.forEach((h, n) => {
    const b = button(row, "", () => {
      opened.add(n); b.classList.add("seen");
      b.firstChild.classList.remove("pop"); void b.offsetWidth; b.firstChild.classList.add("pop");
      const box = el("dialog", "paper", "", document.body);
      el("h2", "", h.label, box); el("p", "", h.message, box);
      button(box, "Close", () => box.close()); box.onclose = () => box.remove(); box.showModal();
    }, opened.has(n) ? "seen" : "");
    el("span", "", h.emoji, b); b.append(fill(h.label));
  });
}
function reactions(page) {
  const row = el("div", "row", "", page), out = el("div", "", "", page);
  out.setAttribute("aria-live", "polite");
  const select = n => {
    choice = n; const r = C.reactions[n];
    [...row.children].forEach((b, k) => { b.classList.toggle("seen", k === n); b.setAttribute("aria-pressed", k === n); });
    out.replaceChildren(); r.reply.forEach(t => el("p", "", t, out));
    send(out, `${r.emoji} ${r.label}`);
  };
  C.reactions.forEach((r, n) => {
    const b = button(row, "", () => { select(n); b.firstChild.classList.add("pop"); if (r.confetti) confetti(); });
    el("span", "", r.emoji, b); b.append(fill(r.label));
  });
  if (choice !== null) select(choice);
}
// Nothing is sent unless she taps the send button
function send(out, answer) {
  const R = C.response, text = "My answer: " + answer;
  if (R.method === "whatsapp" && R.phone) {
    const a = el("a", "btn", "Send my answer to {from} on WhatsApp", out);
    a.href = `https://wa.me/${R.phone}?text=${encodeURIComponent(text)}`; a.target = "_blank"; a.rel = "noopener";
  } else if (R.method === "form" && R.endpoint) {
    const b = button(out, "Send my answer to {from}", async () => {
      b.disabled = true;
      try {
        const res = await fetch(R.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ answer: text }) });
        if (!res.ok) throw 0;
        b.textContent = "Sent";
      } catch (e) { b.disabled = false; toast("That didn’t send. Try again."); }
    });
  }
}
envelope();
