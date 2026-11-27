/* ====== آدرس سایت رکسان را بین دو کوتیشن بنویس (خالی باشد دکمه‌اش نمایش داده نمی‌شود) ====== */
const SITE_URL = "";

const T = {
 en: {
  gameTitle:"Bug hunt",gameSub:"Catch 5 bugs to ship your 28th release.",play:"Run ▶",
  loading:"A birthday delivery…",
  n1:"One more year",n1b:"Open your letter ✉",n2:"One great idea",n2b:"Meet Roxan ♛",n3:"Onward",n3b:"The road ahead 🚀",
  first:"Mohammad",last:"Askari",
  roles:"Programmer / Founder of Roxan / Code lover",
  headline:"Happy 28th,\nMohammad Hossein.",
  desc:"Born on 7 Azar. Today the code can wait: this page is built just for you, in your favourite orange.",
  celebrate:"Celebrate 🎉",
  chapter:"Chapter 28",chTitle:"The man behind Roxan",chText:"Mohammad Hossein built Roxan from an idea into a real website, line by line, with patience and taste. May this be the year it grows far bigger.",
  visit:"Visit Roxan ↗",
  coverSub:"Built by Mohammad Hossein",bookLabel:"His website: Roxan",bookHint:"Hover or tap to open the book",
  wishLabel:"A WISH FOR YOU",
  wishes:["Wishing you a year of good health, peace and remarkable success.","May every line of code begin a new and lasting achievement.","May Roxan shine brighter every day and add to your honours.","Good health, a joyful heart and steady progress, always."],
  date:"Born 7 Azar · turning 28",
  letterTitle:"A letter for you",letterSub:"Tap the seal to open it.",peek:"Happy Birthday!",
  dear:"Dear Mohammad Hossein,",
  p1:"Happy birthday! Today you turn 28, and that deserves more than a short message.",
  p2:"You are someone who turns ideas into things that work. Roxan is proof of it.",
  p3:"From the heart, I wish you good health, peace, joy and ever greater success.",
  sign:"A very happy birthday 🧡",
  garageTitle:"The road ahead",garageSub:"Onward to even greater success",boost:"Go 🚀",
  foot:"Happy birthday, Mohammad Hossein Askari · 7 Azar"
 },
 fa: {
  gameTitle:"شکار باگ",gameSub:"۵ تا باگ را بگیر تا نسخهٔ ۲۸ منتشر شود.",play:"اجرا ▶",
  loading:"یه هدیهٔ تولد در راهه…",
  n1:"یک سال دیگه",n1b:"نامه‌ات رو باز کن ✉",n2:"یک ایدهٔ ناب",n2b:"رکسان رو ببین ♛",n3:"رو به موفقیت",n3b:"مسیر پیشِ رو 🚀",
  first:"محمد حسین",last:"عسکری",
  roles:"برنامه‌نویس / سازندهٔ رکسان / اهل کدنویسی",
  headline:"محمد حسین،\nتولدت خیلی مبارک",
  desc:"۲۸ سالگی مبارک! این صفحه با رنگ دلخواهت و به مناسبت هفتم آذر ساخته شده.",
  celebrate:"جشن بگیر 🎉",
  chapter:"فصل ۲۸",chTitle:"مردِ پشتِ رکسان",chText:"محمد حسین رکسان را از یک ایده به یک سایت واقعی رساند؛ با حوصله و سلیقه. امیدواریم امسال خیلی بزرگ‌تر شود.",
  visit:"دیدن سایت رکسان ↖",
  coverSub:"ساختهٔ محمد حسین",bookLabel:"سایتش: رکسان",bookHint:"برای باز شدن، موس را روی کتاب ببر یا لمسش کن",
  wishLabel:"یک آرزو برای تو",
  wishes:["امیدوارم امسال پر از سلامتی و موفقیت باشد.","امیدوارم رکسان هر روز بهتر و موفق‌تر شود.","امیدوارم کدهایت همان بار اول اجرا شوند.","دلت شاد، تنت سالم و راهت روشن."],
  date:"متولد ۷ آذر · ۲۸ ساله",
  letterTitle:"یک نامه برای تو",letterSub:"روی مُهر بزن تا باز شود.",peek:"تولدت مبارک!",
  dear:"محمد حسین،",
  p1:"تولدت خیلی مبارک! امیدوارم ۲۸ سالگی برایت شروع یک سال خوب و پر از خبرهای خوش باشد.",
  p2:"پشتکارت در کدنویسی و ساختن رکسان واقعاً قابل تحسین است.",
  p3:"برایت سلامتی، آرامش و موفقیت‌های بیشتر آرزو می‌کنم.",
  sign:"تولدت خیلی مبارک 🧡",
  garageTitle:"مسیر پیشِ رو",garageSub:"پیش به سوی موفقیت‌های بیشتر",boost:"حرکت 🚀",
  foot:"تولدت مبارک محمد حسین عسکری · ۷ آذر"
 }
};

const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
let lang = "en";
try { lang = localStorage.getItem("lang") === "fa" ? "fa" : "en"; } catch {}

/* ---------- language ---------- */
function setName(el, text) {
  el.textContent = "";
  // Persian letters must stay joined, so animate it as one piece
  (lang === "fa" ? text.split(" ") : [...text]).forEach((c, n) => {
    const i = document.createElement("i");
    i.textContent = c; i.style.transitionDelay = n * 55 + "ms"; el.append(i);
  });
}
/* shrink or grow each line of the name so it spans the full width */
function fitName() {
  const box = $(".name"), wide = innerWidth >= 1000;
  [["#first", wide ? .86 : 1], ["#last", wide ? .94 : .86]].forEach(([id, share]) => {
    const el = $(id); el.style.fontSize = "100px";
    const w = [...el.children].reduce((s, c) => s + c.offsetWidth, 0) + (lang === "fa" ? (el.children.length - 1) * 22 : 0);
    if (w) el.style.fontSize = Math.min(100 * box.clientWidth * share / w, wide ? Math.min(250, innerHeight * (lang === "fa" ? .15 : .19)) : 200) + "px";
  });
}
function apply() {
  const t = T[lang], fa = lang === "fa";
  document.documentElement.lang = lang;
  document.documentElement.dir = fa ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(e => e.textContent = t[e.dataset.i]);
  setName($("#first"), t.first); setName($("#last"), t.last);
  $(".name").dir = fa ? "rtl" : "ltr";
  $("#langName").textContent = fa ? "English" : "فارسی";
  const link = $("#visit");
  if (link) link.textContent = t.visit;
  fitName(); restartTyping();
}
$("#lang").onclick = () => {
  lang = lang === "en" ? "fa" : "en";
  try { localStorage.setItem("lang", lang); } catch {}
  apply();
};

/* ---------- self-writing wishes ---------- */
let timer;
function restartTyping() {
  clearTimeout(timer);
  const list = T[lang].wishes, out = $("#typed");
  let m = 0, n = 0;
  if (calm) { out.textContent = list[0]; return; }
  (function type() {
    out.textContent = list[m].slice(0, ++n);
    if (n < list[m].length) timer = setTimeout(type, 45);
    else timer = setTimeout(() => { m = (m + 1) % list.length; n = 0; type(); }, 2600);
  })();
}

/* ---------- confetti ---------- */
const cv = $("#confetti"), cx = cv.getContext("2d");
let bits = [], running = false;
function burst() {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight;
  for (let i = 0; i < 160; i++) bits.push({
    x: innerWidth / 2, y: innerHeight * .65, vx: (Math.random() - .5) * 14, vy: -Math.random() * 17 - 4,
    s: Math.random() * 7 + 4, a: Math.random() * 6, c: ["#ff6a1a", "#ffb27d", "#171412", "#ffd23f"][i % 4]
  });
  if (!running) { running = true; requestAnimationFrame(fall); }
}
function fall() {
  cx.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(b => b.y < cv.height + 20);
  for (const b of bits) {
    b.x += b.vx; b.y += b.vy; b.vy += .35; b.vx *= .99; b.a += .15;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c;
    cx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); cx.restore();
  }
  if (bits.length) requestAnimationFrame(fall); else running = false;
}
$("#celebrate").onclick = burst;

/* ---------- book & envelope ---------- */
const book = $("#book");
function openBook(v) { book.classList.toggle("open", v); book.setAttribute("aria-expanded", v); }
if (fine) { book.onpointerenter = () => openBook(true); book.onpointerleave = () => openBook(false); }
book.onclick = e => openBook(fine && e.detail ? true : !book.classList.contains("open"));
if (SITE_URL) {
  const a = Object.assign(document.createElement("a"), { id: "visit", className: "ink", href: SITE_URL, target: "_blank", rel: "noopener" });
  $(".caption").append(document.createElement("br"), a);
}
const env = $("#envelope"), paper = $("#paper");
env.onclick = () => {
  const open = env.classList.toggle("open");
  env.setAttribute("aria-expanded", open);
  clearTimeout(env.t);
  if (!open) { paper.hidden = true; return; }
  env.t = setTimeout(() => {
    paper.hidden = false; burst();
    paper.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  }, calm ? 0 : 1100);
};
$("#boost").onclick = () => {
  const car = $(".car");
  car.classList.add("go");
  setTimeout(() => { car.style.transition = "none"; car.classList.remove("go"); void car.getBoundingClientRect(); car.style.transition = ""; }, 1300);
};

/* ---------- motion: mouse on desktop, gentle drift + tilt on phones ---------- */
const portrait = $("#portrait"), cursor = $("#cursor");
let tx = 0, ty = 0, x = 0, y = 0, touched = 0;
addEventListener("pointermove", e => {
  tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; touched = Date.now();
  if (fine) {
    cursor.style.opacity = 1; cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
    cursor.classList.toggle("big", !!e.target.closest("a,button"));
  }
});
addEventListener("deviceorientation", e => {
  if (e.gamma == null) return;
  tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); touched = Date.now();
});
function loop(now) {
  if (!fine && Date.now() - touched > 400) { tx = Math.sin(now / 1800); ty = Math.cos(now / 2300) * .6; }
  x += (tx - x) * .06; y += (ty - y) * .06;
  const k = fine ? 1 : .6;
  portrait.style.setProperty("--px", x * 14 * k + "px");
  portrait.style.setProperty("--py", y * 4 * k + "px");
  $("#first").style.translate = `${x * -22 * k}px ${y * -5}px`;
  $("#last").style.translate = `${x * 18 * k}px ${y * 5}px`;
  book.style.setProperty("--ry", -14 + x * 14 + "deg");
  book.style.setProperty("--rx", 3 - y * 8 + "deg");
  requestAnimationFrame(loop);
}
if (!calm) requestAnimationFrame(loop);

/* on phones the top words flip by themselves, one after another */
if (!fine && !calm) {
  const flips = document.querySelectorAll(".flip");
  let n = 0;
  setInterval(() => { flips.forEach((f, i) => f.classList.toggle("on", i === n % 4)); n++; }, 2000);
}

/* ---------- start ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .08 });
document.querySelectorAll(".reveal").forEach(e => seen.observe(e));
apply();
document.fonts.ready.then(fitName);
addEventListener("resize", fitName);
setTimeout(() => { $("#splash").classList.add("done"); document.body.classList.add("ready"); setTimeout(burst, 900); }, 1300);

/* ---------- ring cursor + words that react ---------- */
if (fine) addEventListener("pointermove", e => {
  const over = e.target.closest("h1,h2,h3,h4,p,a,button");
  cursor.classList.toggle("big", !!over);
  document.querySelectorAll(".name i").forEach(i => {
    const r = i.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const near = Math.abs(dx) < r.width / 2 + 20 && Math.abs(dy) < r.height / 2;
    i.classList.toggle("hot", near);
    i.style.translate = near && !calm ? `${-dx * .08}px ${-dy * .08}px` : "";
  });
});
/* ---------- bug hunt: the bug waits until you tap it ---------- */
const arena = $("#arena"), play = $("#play"), bug = $("#bug");
let score = 0;
const move = () => { bug.style.left = 5 + Math.random() * 70 + "%"; bug.style.top = 5 + Math.random() * 62 + "%"; };
play.onclick = () => { score = 0; $("#score").textContent = 0; play.hidden = true; bug.hidden = false; move(); };
bug.onclick = () => {
  $("#score").textContent = ++score;
  if (score < 5) return move();
  bug.hidden = true; play.hidden = false; burst();
};

/* ---------- header links: spin, go to the section, highlight it ---------- */
document.querySelectorAll(".links a").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  const id = a.getAttribute("href").slice(1), target = document.getElementById(id);
  a.classList.remove("spin"); void a.offsetWidth; a.classList.add("spin");
  target.classList.add("in");
  setTimeout(() => {
    target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: id === "site" ? "center" : "start" });
    if (id === "site") openBook(true);
    target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
  }, 250);
}));
