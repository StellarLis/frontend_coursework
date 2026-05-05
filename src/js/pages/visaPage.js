import { UIHelper } from "../utils/uiHelper.js";

export class VisaPage {
  #visaChecker;
  #originSelect;
  #destSelect;
  #form;
  #output;

  constructor(visaChecker) {
    this.#visaChecker = visaChecker;
    this.#originSelect = document.getElementById("origin-select");
    this.#destSelect = document.getElementById("dest-select");
    this.#form = document.getElementById("visa-form");
    this.#output = document.getElementById("visa-result");
  }

  init(countries) {
    if (!this.#form) return;
    UIHelper.fillSelect(this.#originSelect, countries);
    UIHelper.fillSelect(this.#destSelect, countries);
    this.#originSelect.selectedIndex = 0;
    this.#destSelect.selectedIndex = 1;

    this.#form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.#handleSubmit();
    });
  }

  #handleSubmit() {
    const res = this.#visaChecker.estimate(
      this.#originSelect.value,
      this.#destSelect.value,
    );
    if (res.error) {
      this.#output.textContent = res.error;
      return;
    }
    this.#output.innerHTML = `
      <p><strong>Нужна виза:</strong> ${res.needVisa ? "Да" : "Нет"}</p>
      <p><strong>Тип:</strong> ${res.type}</p>
      <p><strong>Срок оформления (примерно):</strong> ${res.days > 0 ? res.days + " дней" : "—"}</p>
      <p>${res.note}</p>
    `;
  }
}
