const $ = (selector) => document.querySelector(selector);
const dialog = $("dialog");
const motionOff = matchMedia("(prefers-reduced-motion: reduce)");
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const styles = {
  tutte: "Tutte",
  chiara: "Chiare",
  ambrata: "Ambrate",
  scura: "Scurissime",
  luppolata: "Luppolate",
  acida: "Acide",
};
const dot = (tap) => `<i class="dot" style="background:${tap.color}"></i>`;

function filter(category) {
  for (const button of $("#filters").children) {
    button.setAttribute("aria-pressed", button.dataset.category === category);
  }
  $("#taps").replaceChildren();
  for (const tap of taps) {
    if (category !== "tutte" && tap.cat !== category) continue;
    const button = document.createElement("button");
    button.className = "tap";
    const status = tap.status
      ? `<span class="status ${tap.status}">${tap.status === "new" ? "Appena attaccata" : "In esaurimento"}</span>`
      : "";
    button.innerHTML = `<span class="number">${tap.num}</span>
      <span>${status}<b>${tap.name}</b><small>${dot(tap)}${tap.style} · ${tap.abv}</small></span>
      <span class="plus" aria-hidden="true">+</span>`;
    button.onclick = () => showBeer(tap);
    $("#taps").append(button);
  }
}
for (const [category, label] of Object.entries(styles)) {
  const button = document.createElement("button");
  button.textContent = category === "tutte" ? label + " (" + taps.length + ")" : label;
  button.dataset.category = category;
  button.onclick = () => filter(category);
  $("#filters").append(button);
}
filter("tutte");

// Il dialog nativo gestisce focus, tasto Esc e ripristino del focus.
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
let timer;
function showBeer(tap) {
  dialog.className = "";
  $("#detail").innerHTML = `
    <div class="label">Spina ${tap.num}</div>
    <h3 id="title">${tap.name}</h3>
    <p>${tap.brewery} · ${tap.style}</p>
    <div class="meta"><strong>${tap.abv} ABV</strong><span>${dot(tap)}${tap.srm} SRM</span><strong>${tap.ibu} IBU</strong></div>
    <div class="track"><div style="width:${Math.min(100, tap.ibu)}%"></div></div>
    <strong>Note di degustazione</strong><p>${tap.notes}</p>
    <a class="pair" href="#panino-${tap.food}">Prova con ${sandwiches[tap.food][0]} ${arrow}</a>`;
  $("#detail a").onclick = (event) => {
    event.preventDefault();
    dialog.close();
    const card = $("#panino-" + tap.food);
    $(".highlight")?.classList.remove("highlight");
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "center" });
    card.classList.add("highlight");
    clearTimeout(timer);
    timer = setTimeout(() => card.classList.remove("highlight"), 3500);
  };
  dialog.showModal();
}

sandwiches.forEach(([name, price, ingredients, tag, num], index) => {
  const card = document.createElement("article");
  card.id = "panino-" + index;
  card.tabIndex = -1;
  card.innerHTML = `<img loading="lazy" src="assets/menu-${index}.webp" alt="${name}">
    <span class="tag">${tag}</span><h3>${name}<em>€${price}</em></h3>
    <p>${ingredients}</p><button class="pair">Abbina la spina #${num} ${arrow}</button>`;
  card.querySelector("button").onclick = () => showBeer(taps.find((t) => t.num === "#" + num));
  $("#food").append(card);
});

["Il bancone in acciaio e ottone", "Il bicchiere luminoso", "Una serata tra amici"].forEach(
  (caption, i) => {
    const button = document.createElement("button");
    button.innerHTML = `<img loading="lazy" alt="${caption}" src="assets/pub-${i}.webp">`;
    button.onclick = () => {
      dialog.className = "photo";
      $("#detail").innerHTML = `<img id="title" src="assets/pub-${i}.webp" alt="${caption}">`;
      dialog.showModal();
    };
    $("#gallery").append(button);
  },
);

if (phone) {
  const call = `<a class="btn" href="tel:${phone}">Chiama</a>`;
  $("footer .actions").insertAdjacentHTML("beforeend", call);
  $("#nav").insertAdjacentHTML("beforeend", call);
}
function toggleMenu(open) {
  $("#nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
document.addEventListener("click", (e) =>
  toggleMenu(!!e.target.closest("#menu") && !$("#nav").classList.contains("open")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    toggleMenu(false);
    $("#menu").focus();
  }
});

// Il poster resta visibile fino all'avvio effettivo del filmato.
const player = $("video");
if (video && !motionOff.matches) {
  player.onplaying = () => (player.hidden = false);
  player.onerror = () => (player.hidden = true);
  player.src = video;
  player.play().catch(() => (player.hidden = true));
}
const scene = $(".scene");
const progress = $("#progress");
function scrollEffects() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / height || 0)) + ")";
  scene.style.transform = motionOff.matches
    ? "none"
    : "translateY(" + Math.min(scrollY, 900) * 0.1 + "px)";
}
addEventListener("scroll", scrollEffects, { passive: true });
new ResizeObserver(scrollEffects).observe(document.body);
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries)
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
      observer.unobserve(entry.target);
    }
});
document.querySelectorAll(".block,footer").forEach((section) => observer.observe(section));
