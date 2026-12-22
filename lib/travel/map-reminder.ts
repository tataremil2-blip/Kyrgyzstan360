export function mapReminder(lang: "ru" | "en" | "it", saleOpen: boolean) {
  const ru = lang === "ru";
  const url = ru
    ? "https://www.kyrgyzstan360.com/ru/kyrgyzmap#updates"
    : lang === "it" ? "https://www.kyrgyzstan360.com/it/kyrgyzmap#updates" : "https://www.kyrgyzstan360.com/en/kyrgyzmap#updates";
  const subject = ru ? "Ваш пробный месяц в KyrgyzMap закончился" : lang === "it" ? "È terminato il tuo mese gratuito di KyrgyzMap" : "Your free month of KyrgyzMap has ended";
  const intro = ru
    ? "Спасибо, что попробовали карту! Автоматических списаний нет."
    : lang === "it" ? "Grazie per aver provato la mia mappa! Non ci sarà alcun addebito automatico." : "Thanks for trying my map! You won’t be charged automatically.";
  const offer = ru
    ? saleOpen
      ? "Понравилась карта? Купите полный доступ, чтобы и дальше планировать ночёвки, считать расходы и скачивать маршруты."
      : "Понравилась карта? Мы готовим полную версию к продаже. Уже можно посмотреть, что в неё войдёт."
    : lang === "it" ? saleOpen ? "Ti è piaciuta la mappa? Acquista l’accesso completo per continuare a pianificare i pernottamenti, stimare i costi e scaricare gli itinerari." : "Ti è piaciuta la mappa? Stiamo preparando il lancio dell’accesso completo. Ecco un’anteprima di ciò che ti aspetta." : saleOpen
      ? "Enjoyed the map? Buy full access to keep planning overnight stops, estimating costs and downloading routes."
      : "Enjoyed the map? We’re preparing to launch full access. Here’s a preview of what you’ll get.";
  const gift = ru
    ? "После оплаты вы получите в подарок мой PDF-гайдбук по Кыргызстану на английском языке."
    : lang === "it" ? "Dopo il pagamento riceverai in omaggio una copia della mia guida del Kirghizistan in PDF." : "After payment, you’ll receive a complimentary copy of my English-language PDF guidebook to Kyrgyzstan.";
  const updates = ru
    ? "Я постоянно добавляю новые места и обновляю подсказки на карте. А ещё готовлю карты Узбекистана, Таджикистана и Казахстана."
    : lang === "it" ? "Aggiungo regolarmente luoghi e aggiorno i consigli sulla mappa. Sto preparando anche le mappe di Uzbekistan, Tagikistan e Kazakistan." : "I keep adding places and updating my tips on the map. I’m also working on maps of Uzbekistan, Tajikistan and Kazakhstan.";
  const action = ru
    ? saleOpen ? "Купить полную карту" : "Что войдёт в полную версию"
    : lang === "it" ? saleOpen ? "Acquista l’accesso alla mappa completa" : "Scopri cosa è incluso" : saleOpen ? "Buy full map access" : "See what’s included";
  const signature = ru ? "Эмиль Закиров · Kyrgyzstan360" : lang === "it" ? "Emil Zakirov · Kyrgyzstan360" : "Emil Zakirov · Kyrgyzstan360";
  const note = ru
    ? "Вы попросили один раз напомнить об окончании пробного месяца."
    : lang === "it" ? "Hai richiesto questo unico promemoria alla fine del mese gratuito." : "You asked for this one-time reminder at the end of your free month.";
  const text = [subject, intro, offer, gift, action + " — " + url, updates, signature, note].join("\n\n");
  const html = `<div lang="${lang}" style="max-width:520px;margin:auto;padding:24px;background:#fafbf8;color:#193832;font:16px/1.5 'Segoe UI',Arial,sans-serif">
    <h1 style="margin:0;font-size:24px;line-height:1.2">${subject}</h1>
    <p>${intro}</p><p>${offer}</p><p><strong>${gift}</strong></p>
    <a href="${url}" style="display:inline-block;background:#14594e;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:700">${action} →</a>
    <p>${updates}</p><p><strong>${signature}</strong></p>
    <p style="border-top:1px solid #d8e5de;padding-top:12px;color:#496660;font-size:13px">${note}</p>
  </div>`;
  return {subject, text, html};
}
