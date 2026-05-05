export class VisaChecker {
  #countryService;

  constructor(countryService) {
    this.#countryService = countryService;
  }

  estimate(originCode, destCode) {
    const origin = this.#countryService.find(originCode);
    const dest = this.#countryService.find(destCode);

    if (!origin || !dest) return { error: "Не удалось загрузить данные стран" };
    if (origin.cca2 === dest.cca2)
      return { needVisa: false, note: "Вы едете в свою страну." };

    const destRegion = dest.region || "";
    let needVisa = false;
    if (destRegion === "Europe" && origin.region !== "Europe") needVisa = true;
    if (destRegion === "Asia" && origin.region === "Oceania") needVisa = true;

    return {
      needVisa,
      type: needVisa
        ? "Виза / e-Visa"
        : "Не требуется (возможен безвиз или по прибытии)",
      days: needVisa ? 10 + Math.floor(Math.random() * 15) : 0,
      note: "Информация оценочная. Рекомендуем обратиться в консульство.",
    };
  }
}
