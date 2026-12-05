const CONFIG = {
  showLabel: "Show more",
  hideLabel: "Show less",
  skills: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  cardThemes: [
    { name: "Classic White", bg: "#ffffff", border: "#d7e3f4" },
    { name: "Warm Sand",     bg: "#fffbeb", border: "#fde68a" },
    { name: "Soft Mint",     bg: "#ecfdf5", border: "#a7f3d0" },
    { name: "Cool Lavender", bg: "#f5f3ff", border: "#ddd6fe" }
  ]
};

const card = document.getElementById("profileCard");
const button = document.getElementById("moreBtn");
const bgButton = document.getElementById("bgBtn");
const resetButton = document.getElementById("resetBtn");
const extra = document.getElementById("extra");
const countText = document.getElementById("count");
const skillTagsContainer = document.getElementById("skillTags");

let clicks = 0;
let themeIndex = 0;

function renderSkills() {
  skillTagsContainer.innerHTML = "";
  CONFIG.skills.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "skill-tag";
    span.textContent = skill;
    skillTagsContainer.appendChild(span);
  });
}

button.addEventListener("click", function () {
  extra.hidden = !extra.hidden;

  button.textContent = extra.hidden ? CONFIG.showLabel : CONFIG.hideLabel;

  clicks += 1;
  countText.textContent = clicks;
});

bgButton.addEventListener("click", function () {
  themeIndex = (themeIndex + 1) % CONFIG.cardThemes.length;
  const activeTheme = CONFIG.cardThemes[themeIndex];
  card.style.backgroundColor = activeTheme.bg;
  card.style.borderColor = activeTheme.border;
  bgButton.textContent = `Theme: ${activeTheme.name}`;
});

resetButton.addEventListener("click", function () {
  clicks = 0;
  countText.textContent = clicks;
});

renderSkills();
