import { UIHelper } from "../utils/uiHelper.js";

export class ConverterPage {
  #converter;
  #fromSelect;
  #toSelect;
  #form;
  #output;

  constructor(converter) {
    this.#converter = converter;
    this.#fromSelect = document.getElementById("conv-from");
    this.#toSelect = document.getElementById("conv-to");
    this.#form = document.getElementById("conv-form");
    this.#output = document.getElementById("conv-result");
  }

  init(currencyCodes) {
    if (!this.#form) return;
    UIHelper.fillCurrencySelect(this.#fromSelect, currencyCodes);
    UIHelper.fillCurrencySelect(this.#toSelect, currencyCodes);
    this.#fromSelect.value = "USD";
    this.#toSelect.value = "EUR";

    this.#form.addEventListener("submit", async (e) => {
      e.preventDefault();
      await this.#handleSubmit();
    });
  }

  async #handleSubmit() {
    const amount =
      parseFloat(document.getElementById("conv-amount").value) || 0;
    const from = this.#fromSelect.value;
    const to = this.#toSelect.value;
    this.#output.textContent = "Загрузка...";
    try {
      const r = await this.#converter.convert(amount, from, to);
      this.#output.innerHTML = `
        <p>Курс: 1 ${from} = ${r.rate.toFixed(4)} ${to}</p>
        <p>Результат: ${r.result.toFixed(2)} ${to}</p>
      `;
    } catch {
      this.#output.textContent = "Не удалось получить курс";
    }
  }
}
