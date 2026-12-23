import { validEmail } from "@/lib/email-leads/validation";

export function emailCompletions(value: string, ru: boolean) {
  const [local, prefix = "", extra] = value.trim().split("@");
  if (!local || extra !== undefined) return [];
  const domains = ru
    ? ["gmail.com", "mail.ru", "yandex.ru", "icloud.com", "outlook.com"]
    : ["gmail.com", "icloud.com", "outlook.com", "hotmail.com", "yahoo.com"];
  return domains
    .filter(domain => domain.startsWith(prefix.toLowerCase()) && domain.length > prefix.length)
    .map(domain => local + "@" + domain)
    .filter(validEmail);
}

// Some in-app browsers have neither saved-contact autofill nor a datalist picker.
export function EmailSuggestions({ value, ru, onSelect }: {
  value: string;
  ru: boolean;
  onSelect: (address: string) => void;
}) {
  const addresses = emailCompletions(value, ru);
  if (!addresses.length) return null;
  return <div className="k360-email-domains">
    {addresses.map(address => {
      const suffix = address.slice(address.indexOf("@"));
      return <button key={suffix} type="button" onClick={event => {
        const field = event.currentTarget.form?.elements.namedItem("email");
        // A phone may have filled the field without telling React.
        if (!(field instanceof HTMLInputElement) || field.value !== value) return;
        field.value = address;
        onSelect(address);
        field.focus();
      }}>{suffix}</button>;
    })}
  </div>;
}
