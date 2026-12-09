import { projects } from "../data/projects.js";

function projectMarkup(project) {
  const { number, title, category, year, description, image, link } = project;

  // A real link makes the whole item a clickable anchor (better for
  // a11y + "open in new tab"); no link yet -> a button so it still
  // plays the click transition without navigating anywhere broken.
  const tag = link ? "a" : "button";
  const hrefAttr = link ? `href="${link}"` : `type="button"`;

  return `
    <${tag} class="work__item" data-work-item ${hrefAttr} data-project-id="${project.id}">
      <div class="work__item-media" data-cursor-view="VIEW PROJECT" data-work-media>
        <img src="${image}" alt="${title} preview" loading="lazy" decoding="async" />
      </div>
      <div class="work__item-row">
        <span class="work__item-number">${number}</span>
        <span class="work__item-title">${title}</span>
        <span class="work__item-category">${category}</span>
        <span class="work__item-year">${year}</span>
      </div>
      <p class="work__item-desc">${description}</p>
    </${tag}>
  `;
}

export function renderProjects() {
  const list = document.getElementById("workList");
  if (!list) return;

  list.innerHTML = projects.map(projectMarkup).join("");
}
