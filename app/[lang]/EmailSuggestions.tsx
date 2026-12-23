import type { Locale } from "@/lib/i18n";
import { validEmail } from "@/lib/email-leads/validation";

const domains = {
  ru: ["gmail.com", "mail.ru", "yandex.ru", "icloud.com", "outlook.com"],
  other: ["gmail.com", "icloud.com", "outlook.com", "hotmail.com", "yahoo.com"],
};
const hints = {
  ru: ["Введите имя до @, затем выберите домен или допишите адрес.", "Переключите клавиатуру на латиницу для ввода почты."],
  en: ["Type the part before @, then choose a domain or finish the address.", "Switch to a Latin keyboard to enter your email."],
  it: ["Scrivi la parte prima di @, poi scegli il dominio o completa l’indirizzo.", "Usa una tastiera con lettere latine per inserire l’email."],
  fr: ["Saisissez la partie avant @, puis choisissez un domaine ou complétez l’adresse.", "Passez au clavier latin pour saisir votre adresse e-mail."],
};

export function emailCompletions(value: string, ru: boolean) {
  const [local, prefix = "", extra] = value.trim().split("@");
  if (!local || extra !== undefined) return [];
  return (ru ? domains.ru : domains.other)
    .filter(domain => domain.startsWith(prefix.toLowerCase()) && domain.length > prefix.length)
    .map(domain => local + "@" + domain)
    .filter(validEmail);
}

// Always show the shortcuts for an empty field, even without iOS contact suggestions.
// Never invent a mailbox or replace a full address silently filled by the browser.
export function EmailSuggestions({ value, locale, onSelect }: {
  value: string;
  locale: Locale;
  onSelect: (address: string) => void;
}) {
  const ru = locale === "ru";
  const cyrillic = /[\u0400-\u04ff]/.test(value);
  const prompt = !value.trim() || cyrillic;
  const choices = prompt
    ? (ru ? domains.ru : domains.other).map(domain => "@" + domain)
    : emailCompletions(value, ru);
  if (!choices.length) return null;
  return <div className="k360-email-domains">
    {prompt && <span role="status">{hints[locale][cyrillic ? 1 : 0]}</span>}
    {choices.map(address => <button key={address.slice(address.indexOf("@"))} type="button" aria-disabled={prompt}
      tabIndex={prompt ? -1 : 0}
      onPointerDown={event => {
        // Keep the keyboard (and the button under the fingertip) in place until click.
        if (event.button === 0) event.preventDefault();
      }}
      onClick={event => {
        const field = event.currentTarget.form?.elements.namedItem("email");
        if (!(field instanceof HTMLInputElement)) return;
        if (field.value !== value) return;
        if (!prompt) {
          field.value = address;
          onSelect(address);
        }
        field.focus();
      }}>{address.slice(address.indexOf("@"))}</button>)}
  </div>;
}
