const CONFIG = {
  storageKey: "cec319_dashboard_theme",
  defaultTheme: "light",
  darkBtnLabel: "Switch to Light Mode",
  lightBtnLabel: "Switch to Dark Mode"
};

const themeButton = document.getElementById("themeBtn");
const menuButton = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const dashboard = document.querySelector(".dashboard");

function applyTheme(theme) {
  const isDark = theme === "dark";
  dashboard.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? CONFIG.darkBtnLabel : CONFIG.lightBtnLabel;
}

const savedTheme = localStorage.getItem(CONFIG.storageKey) || CONFIG.defaultTheme;
applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
  const isNowDark = dashboard.classList.toggle("dark");

  themeButton.textContent = isNowDark ? CONFIG.darkBtnLabel : CONFIG.lightBtnLabel;

  localStorage.setItem(CONFIG.storageKey, isNowDark ? "dark" : "light");
});

menuButton.addEventListener("click", () => {
  const isHidden = menu.classList.toggle("is-hidden");
  menuButton.setAttribute("aria-expanded", String(!isHidden));
});
