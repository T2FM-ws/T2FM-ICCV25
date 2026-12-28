(() => {
  const head = document.querySelector("header");
  const toggle = head.querySelector(".mobile-nav");
  const navigation = head.querySelector(".nav-links");
  const years = head.querySelector(".years");

  function showMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("open", open);
  }
  toggle.addEventListener("click", () => {
    years.open = false;
    const opening = !navigation.classList.contains("open");
    showMenu(opening);
    if (opening) navigation.querySelector("a").focus();
  });
  document.addEventListener("click", (event) => {
    if (!years.contains(event.target) || event.target.closest("a"))
      years.open = false;
    if (!toggle.contains(event.target)) showMenu(false);
  });
  head.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !head.contains(event.relatedTarget)) {
      years.open = false;
      showMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (years.open) {
      years.open = false;
      years.querySelector("summary").focus();
    } else if (navigation.classList.contains("open")) {
      showMenu(false);
      toggle.focus();
    }
  });
  matchMedia("(min-width: 63.01rem)").addEventListener("change", () =>
    showMenu(false),
  );
  const links = [...navigation.querySelectorAll("a")];
  if (location.protocol !== "file:") {
    document.querySelectorAll('a[href$="/index.html"]').forEach((a) => {
      if (a.origin === location.origin) a.href = a.href.slice(0, -10);
    });
  }
  const sections = links.map((link) => document.querySelector(link.hash));
  let selected;
  function highlight() {
    const edge = head.offsetHeight + Math.min(145, innerHeight * 0.26);
    let index = 0;
    sections.forEach((s, i) => {
      if (s.getBoundingClientRect().top <= edge) index = i;
    });
    if (
      window.scrollY + innerHeight >=
      document.documentElement.scrollHeight - 3
    )
      index = links.length - 1;
    if (selected === links[index]) return;
    links.forEach((link) => link.removeAttribute("aria-current"));
    selected = links[index];
    selected.setAttribute("aria-current", "location");
  }
  window.addEventListener("scroll", highlight, { passive: true });
  window.addEventListener("resize", highlight);
  window.addEventListener("pageshow", () => {
    showMenu(false);
    years.open = false;
    highlight();
  });
  highlight();

  const controls = document.querySelector(".paper-controls");
  if (!controls) return;
  const search = controls.querySelector("input");
  const filters = [...controls.querySelectorAll("[data-kind]")];
  const papers = [...document.querySelectorAll(".papers li")];
  const output = controls.querySelector("output");
  const empty = document.querySelector("#no-papers");
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const strings = papers.map((paper) =>
    normalize(
      paper.querySelector("h3").textContent +
        " " +
        paper.querySelector("p").textContent,
    ),
  );
  let kind = "All";
  function update() {
    const words = normalize(search.value).split(" ");
    let n = 0;
    papers.forEach((paper, i) => {
      const ok =
        (kind === "All" || paper.dataset.kind === kind) &&
        words.every((word) => strings[i].includes(word));
      paper.hidden = !ok;
      if (ok) n++;
    });
    output.value = n + (n === 1 ? " paper" : " papers");
    empty.hidden = n !== 0;
    filters.forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.kind === kind)),
    );
  }
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      kind = button.dataset.kind;
      update();
    }),
  );
  search.addEventListener("input", update);
  empty.querySelector("button").addEventListener("click", () => {
    search.value = "";
    kind = "All";
    update();
    search.focus();
  });
  controls.hidden = false;
  window.addEventListener("pageshow", update);
  update();
})();
