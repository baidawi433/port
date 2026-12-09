import { contactLinks } from "../data/contact.js";

export function renderContactLinks() {
  const container = document.getElementById("contactLinks");
  if (!container) return;

  container.innerHTML = contactLinks
    .map(
      ({ label, value, href }) => `
      <li class="contact__item">
        <a
          class="contact__link"
          href="${href}"
          data-cursor-view="OPEN"
          ${href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}
        >
          <span class="contact__label">${label}</span>
          <span class="contact__value">${value}</span>
        </a>
      </li>
    `
    )
    .join("");
}
