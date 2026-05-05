import { CountryService } from "./services/countryService.js";
import { VisaChecker } from "./services/visaChecker.js";
import { CurrencyConverter } from "./services/currencyConverter.js";
import { VisaPage } from "./pages/visaPage.js";
import { ConverterPage } from "./pages/converterPage.js";
import { CountriesPage } from "./pages/countriesPage.js";
import { ContactPage } from "./pages/contactPage.js";

export class App {
  #countryService = new CountryService();
  #visaChecker = new VisaChecker(this.#countryService);
  #currencyConverter = new CurrencyConverter();

  async init() {
    const countries = await this.#countryService.fetchAll();

    new VisaPage(this.#visaChecker).init(countries);
    new ConverterPage(this.#currencyConverter).init(
      this.#countryService.getCurrencies(),
    );
    new CountriesPage(countries).init();
    new ContactPage().init(countries);
  }
}
