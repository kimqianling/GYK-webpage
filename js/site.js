const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const portraitSwitch = document.querySelector(".portrait-switch");
portraitSwitch?.addEventListener("click", (event) => {
  if (event.detail && event.pointerType !== "touch" && matchMedia("(hover: hover)").matches) return;
  const pressed = portraitSwitch.getAttribute("aria-pressed") === "true";
  portraitSwitch.setAttribute("aria-pressed", String(!pressed));
});
