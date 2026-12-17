(() => {
  "use strict";
  const profile = window.PORTFOLIO_PROFILE || {};
  const root = document.documentElement;
  const theme = document.querySelector(".theme");
  let stored;
  try { stored = localStorage.getItem("sa-theme"); } catch {}
  function setTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === "dark" ? "☀" : "☾";
    theme.setAttribute("aria-label", value === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  setTheme(stored === "light" ? "light" : "dark");
  theme.addEventListener("click", () => {
    const value = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(value);
    try { localStorage.setItem("sa-theme", value); } catch {}
  });
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navlinks");
  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));
  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    projects.forEach(project => {
      project.hidden = button.dataset.category !== "All" && project.dataset.filter !== button.dataset.category;
    });
  }));
  const dialog = document.querySelector("#lightbox");
  document.querySelectorAll("[data-zoom]").forEach(button => button.addEventListener("click", () => {
    dialog.querySelector("img").src = button.dataset.zoom;
    dialog.showModal();
  }));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  const email = typeof profile.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)
    ? profile.email : "shehzilam1234@gmail.com";
  const form = document.querySelector("#inquiry");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.querySelector("#name").value.trim();
    const topic = document.querySelector("#topic").value;
    const details = document.querySelector("#message").value.trim();
    const subject = "Portfolio inquiry: " + topic;
    const body = "Name: " + name + "\nProject type: " + topic + "\n\n" + details;
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    document.querySelector("#formStatus").textContent = "Your draft will open if an email application is configured. You can also email me directly using the link.";
  });
})();
