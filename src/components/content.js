import { skillGroups, whatIDo } from "../data/content.js";

export function renderSkills() {
  const container = document.getElementById("skillsList");
  if (!container) return;

  container.innerHTML = skillGroups
    .map(
      ({ group, items }) => `
      <div class="skills__group">
        <h4 class="skills__group-label">${group}</h4>
        <ul class="skills__group-items">
          ${items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

export function renderWhatIDo() {
  const container = document.getElementById("whatIDoList");
  if (!container) return;

  container.innerHTML = whatIDo
    .map((item, i) => `
      <li class="whatido__item">
        <span class="whatido__index">${String(i + 1).padStart(2, "0")}</span>
        <span class="whatido__label">${item}</span>
      </li>
    `)
    .join("");
}
