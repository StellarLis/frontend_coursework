export class UIHelper {
  static fillSelect(selectEl, countries) {
    selectEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    countries.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.cca2 || c.ccn3 || c.name.common;
      opt.textContent = c.name.common;
      frag.appendChild(opt);
    });
    selectEl.appendChild(frag);
  }

  static fillCurrencySelect(selectEl, codes) {
    codes.forEach((code) => {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = code;
      selectEl.appendChild(opt);
    });
  }
}
