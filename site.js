// Language, day or night, text size, and the contact form.
const page = document.documentElement;
const $ = (id) => document.getElementById(id);

// Remembers choices on this device. Some browsers block this, which is fine.
const saved = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let lang = saved("lang") || (navigator.language.startsWith("ms") ? "ms" : "en");
let night = (saved("time") || (matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day")) === "night";
let big = saved("size") === "big";
const say = (key) => TEXT[key][lang === "ms" ? 1 : 0];

function show() {
  page.lang = lang;
  page.dataset.time = night ? "night" : "day";
  page.classList.toggle("big", big);
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = say(el.dataset.t); });
  document.querySelectorAll("[data-src-ms]").forEach((img) => {
    img.src = lang === "ms" ? img.dataset.srcMs : img.dataset.srcEn;
    img.alt = say(img.dataset.alt);
  });
  $("lang").textContent = lang === "ms" ? "English" : "Bahasa Melayu";
  $("lang").lang = lang === "ms" ? "en" : "ms";
  $("time").setAttribute("aria-pressed", night);
  $("size").setAttribute("aria-pressed", big);
  document.querySelector('meta[name="theme-color"]').content = night ? "#1b2652" : "#cdeaf4";
}

$("lang").onclick = () => { lang = lang === "ms" ? "en" : "ms"; save("lang", lang); $("done").textContent = ""; show(); };
$("time").onclick = () => { night = !night; save("time", night ? "night" : "day"); show(); };
$("size").onclick = () => { big = !big; save("size", big ? "big" : "normal"); show(); };

// "Ask about..." buttons pick the right shop in the form.
document.querySelectorAll("[data-topic]").forEach((a) => {
  a.addEventListener("click", () => { $("f2").value = a.dataset.topic; });
});

// Opens the visitor's own email app with everything filled in.
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("f1").value.trim();
  const topic = $("f2").selectedOptions[0].textContent;
  const subject = `Website: ${topic} (${name})`;
  const body = `${$("f3").value.trim()}\n\n${name}`;
  $("done").textContent = say("f_done");
  location.href = `mailto:alif@optimistcreative.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector(".tools").hidden = false;
show();
