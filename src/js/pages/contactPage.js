import { UIHelper } from "../utils/uiHelper.js";
import { FormValidator } from "../utils/formValidator.js";

export class ContactPage {
  #form;
  #feedback;

  constructor() {
    this.#form = document.getElementById("contact-form");
    this.#feedback = document.getElementById("c-feedback");
  }

  init(countries) {
    if (!this.#form) return;
    const destSelect = document.getElementById("c-dest");
    if (destSelect) UIHelper.fillSelect(destSelect, countries);

    this.#form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.#handleSubmit();
    });
  }

  #handleSubmit() {
    const error = FormValidator.validateContact(this.#form);
    if (error) {
      this.#feedback.textContent = error;
      this.#feedback.style.color = "crimson";
      return;
    }
    this.#feedback.style.color = "green";
    this.#feedback.textContent =
      "Заявка отправлена. Мы свяжемся с вами в течение 1-2 рабочих дней.";
    this.#form.reset();
  }
}
