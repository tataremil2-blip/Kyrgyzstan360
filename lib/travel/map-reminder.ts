export function mapReminder(lang: "ru" | "en", saleOpen: boolean) {
  const ru = lang === "ru";
  const url = ru
    ? "https://www.kyrgyzstan360.com/ru/kyrgyzmap#updates"
    : "https://www.kyrgyzstan360.com/en/kyrgyzmap#updates";
  const subject = ru ? "Ваш пробный месяц в KyrgyzMap закончился" : "Your free month of KyrgyzMap has ended";
  const intro = ru
    ? "Спасибо, что попробовали карту! Автоматических списаний нет."
    : "Thanks for trying my map! You won’t be charged automatically.";
  const offer = ru
    ? saleOpen
      ? "Понравилась карта? Купите полный доступ, чтобы и дальше планировать ночёвки, считать расходы и скачивать маршруты."
      : "Понравилась карта? Мы готовим полную версию к продаже. Уже можно посмотреть, что в неё войдёт."
    : saleOpen
      ? "Enjoyed the map? Buy full access to keep planning overnight stops, estimating costs and downloading routes."
      : "Enjoyed the map? We’re preparing to launch full access. Here’s a preview of what you’ll get.";
  const gift = ru
    ? "После оплаты вы получите в подарок мой PDF-гайдбук по Кыргызстану на английском языке."
    : "After payment, you’ll receive a complimentary copy of my English-language PDF guidebook to Kyrgyzstan.";
  const updates = ru
    ? "Я постоянно добавляю новые места и обновляю подсказки на карте. А ещё готовлю карты Узбекистана, Таджикистана и Казахстана."
    : "I keep adding places and updating my tips on the map. I’m also working on maps of Uzbekistan, Tajikistan and Kazakhstan.";
  const action = ru
    ? saleOpen ? "Купить полную карту" : "Что войдёт в полную версию"
    : saleOpen ? "Buy full map access" : "See what’s included";
  const signature = ru ? "Эмиль Закиров · Kyrgyzstan360" : "Emil Zakirov · Kyrgyzstan360";
  const note = ru
    ? "Вы попросили один раз напомнить об окончании пробного месяца."
    : "You asked for this one-time reminder at the end of your free month.";
  const text = [subject, intro, offer, gift, action + " — " + url, updates, signature, note].join("\n\n");
  const html = `<div lang="${ru ? "ru" : "en"}" style="max-width:520px;margin:auto;padding:24px;background:#fafbf8;color:#193832;font:16px/1.5 'Segoe UI',Arial,sans-serif">
    <h1 style="margin:0;font-size:24px;line-height:1.2">${subject}</h1>
    <p>${intro}</p><p>${offer}</p><p><strong>${gift}</strong></p>
    <a href="${url}" style="display:inline-block;background:#14594e;color:#fff;padding:12px 18px;border-radius:12px;text-decoration:none;font-weight:700">${action} →</a>
    <p>${updates}</p><p><strong>${signature}</strong></p>
    <p style="border-top:1px solid #d8e5de;padding-top:12px;color:#496660;font-size:13px">${note}</p>
  </div>`;
  return {subject, text, html};
}
