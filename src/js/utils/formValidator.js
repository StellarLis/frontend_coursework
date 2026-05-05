export class FormValidator {
  static validateContact(form) {
    const get = (id) => form.querySelector(id)?.value.trim() ?? "";

    if (get("#c-name").length < 2) return "Введите корректное имя";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get("#c-email")))
      return "Введите корректный email";
    if (get("#c-phone").length < 6) return "Введите корректный телефон";
    if (!get("#c-dest")) return "Выберите страну назначения";
    if (!get("#c-type")) return "Выберите тип визы";
    return null;
  }
}
