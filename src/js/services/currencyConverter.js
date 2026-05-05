export class CurrencyConverter {
  static BASE_URL = "https://open.er-api.com/v6/latest/";

  async convert(amount, from, to) {
    const res = await fetch(
      CurrencyConverter.BASE_URL + encodeURIComponent(from),
    );
    const json = await res.json();
    if (json.result !== "success") throw new Error("Rate API error");
    const rate = json.rates[to];
    if (!rate) throw new Error("Unknown target currency");
    return { rate, result: amount * rate };
  }
}