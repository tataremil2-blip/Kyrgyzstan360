const notices = {
  ru: "Сохраняем ваш email и историю обращений для обслуживания. Подписка на рекламу оформляется отдельно. Если нет покупок, подписки и открытых заявок, удаляем контакт из CRM через 12 месяцев без активности.",
  en: "We keep your email and request history to provide the service. Marketing requires a separate opt-in. If you have no purchases, subscriptions or open requests, we remove your contact from our CRM after 12 months of inactivity.",
  fr: "Nous conservons votre e-mail et l’historique de vos demandes pour vous répondre. Les offres exigent un accord distinct. Sans achat, abonnement ni demande en cours, nous supprimons votre fiche après 12 mois d’inactivité.",
  it: "Conserviamo email e richieste per offrirti il servizio. Le offerte richiedono un consenso separato. Se non ci sono acquisti, iscrizioni o richieste aperte, eliminiamo il contatto dal CRM dopo 12 mesi di inattività.",
};

export default function ContactNotice({lang}: {lang:keyof typeof notices}) {
  return <>{notices[lang]}</>;
}
