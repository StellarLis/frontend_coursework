export class CountryService {
  #cache = [];

  async fetchAll() {
    if (this.#cache.length) return this.#cache;
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,cca2,ccn3,region,flags,capital,languages,currencies",
      );
      const data = await res.json();
      this.#cache = data.sort((a, b) =>
        a.name.common.localeCompare(b.name.common),
      );
      return this.#cache;
    } catch (e) {
      console.error("Countries load error", e);
      return [];
    }
  }



  find(code) {
    return this.#cache.find(
      (c) => c.cca2 === code || c.ccn3 === code || c.name.common === code,
    );
  }

  getCurrencies() {
    const currencies = new Set();
    this.#cache.forEach((c) => {
      if (c.currencies)
        Object.keys(c.currencies).forEach((k) => currencies.add(k));
    });
    return Array.from(currencies).sort();
  }

  get countries() {
    return this.#cache;
  }
}
