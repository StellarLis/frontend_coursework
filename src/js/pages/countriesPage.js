export class CountriesPage {
  #container;
  #searchInput;
  #countries;

  constructor(countries) {
    this.#container = document.getElementById("countries-list");
    this.#searchInput = document.getElementById("country-search");
    this.#countries = countries;
  }

  init() {
    if (!this.#container) return;
    this.#render(this.#countries);
    this.#searchInput?.addEventListener("input", () => {
      const q = this.#searchInput.value.trim().toLowerCase();
      const filtered = this.#countries.filter((c) =>
        c.name.common.toLowerCase().includes(q),
      );
      this.#render(filtered);
    });
  }

  #render(list) {
    this.#container.innerHTML = "";
    list.forEach((c) => {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.className = "card__image";
      img.src = c.flags?.png ?? "";
      img.alt = `${c.name.common} flag`;

      const langs = c.languages ? Object.values(c.languages).join(", ") : "—";

      card.innerHTML = `
        <h4 class="card__title">${c.name.common}</h4>
        <p class="card__text"><strong>Столица:</strong> ${c.capital?.[0] ?? "—"}</p>
        <p class="card__text"><strong>Регион:</strong> ${c.region || "—"}</p>
        <p class="card__text"><strong>Языки:</strong> ${langs}</p>
      `;
      card.prepend(img);
      this.#container.appendChild(card);
    });
  }
}
