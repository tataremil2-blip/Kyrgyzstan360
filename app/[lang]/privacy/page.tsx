import { getTranslator } from "@/lib/server-translations";
import LegalLayout from "../legal/LegalLayout";

const sections = [
  ["Scope and operator","Individual entrepreneur Emil Zakirov operates kyrgyzstan360.com. This policy covers trip enquiries, bookings and digital purchases. Send access, correction, deletion or consent withdrawal requests to tataremil2@gmail.com. We may need to verify your identity and retain records required for accounting and disputes."],
  ["Who we are", "Kyrgyzstan360 is operated by Emil Zakirov in Bishkek, Kyrgyz Republic. For privacy questions, contact tataremil2@gmail.com."],
  ["Information we collect", "Inquiry forms may collect your first name, last name, email address and WhatsApp or telephone number. Booking-related forms may also collect information you choose to provide for planning your request."],
  ["Why we collect information", "We use this information to respond to inquiries, provide requested tour information, communicate about potential bookings, prepare requested itineraries or proposals, manage confirmed bookings and provide customer support."],
  ["Inquiry and booking forms", "Submitting an inquiry does not automatically subscribe you to marketing emails. We use form information for the inquiry or booking-related purpose for which you provide it."],
  ["How information is processed", "Information is processed by Kyrgyzstan360 to manage communications and requested travel services. Access is limited to what is reasonably needed for those purposes."],
  ["Service providers", "The website uses Resend to deliver travel inquiries to Kyrgyzstan360. Resend processes the information required to deliver those messages."],
  ["Orders and payment data","We use your email, order number, amount and payment status for order support, accounting and refunds. Once activated, Freedom Pay and the banks will handle card payments on their payment pages. Our forms do not request full card numbers or security codes."],
  ["Cookies and technical information", "The website uses local browser storage to remember cookie consent and Winter promotional preferences, and a cookie to remember your language. See the Cookie Policy for details."],
  ["Data retention", "Information is retained only for as long as reasonably necessary to respond to your inquiry, manage requested or confirmed services, meet applicable obligations or resolve related questions."],
  ["International data processing", "Using website forms and third-party services may involve processing outside your country. We use providers only where reasonably necessary to operate the website and respond to your request."],
  ["Your privacy rights", "You may contact us to ask about the personal information we hold about you or to request correction or deletion where applicable."],
  ["Data security", "We use reasonable measures to protect information, but no online transmission or storage method can be guaranteed completely secure."],
  ["Changes to this policy", "This policy may be updated when the website, services or applicable requirements change. The latest version is published on this page."],
  ["Contact", "Contact Emil Zakirov / Kyrgyzstan360 at tataremil2@gmail.com for privacy questions."],
] as const;

const analyticsPolicy = {
  en: ["Optional analytics", "If you opt in, Google Analytics 4 helps us understand visits and accepted requests. You can also independently opt in to ad attribution using Google click identifiers. For guidebook delivery and support we keep your email, order, payment status and delivery history in Supabase. Resend delivers the private link. Freedom Pay processes card details on its own page. With analytics consent, recognised sources and campaign labels are stored for this tab session and included in submitted requests. We compare confirmed subscriptions with later inquiries and payment stages by matching email addresses within the CRM. Names, email addresses, phone numbers and request text are never sent to Analytics. You can change your choice in the Cookie Policy."],
  ru: ["Необязательная аналитика", "С вашего согласия Google Analytics 4 помогает учитывать посещения и принятые заявки. Отдельно можно разрешить учёт переходов из рекламы по идентификаторам клика Google. Для выдачи гайдбука и поддержки храним в Supabase email, заказ, статус оплаты и историю отправки. Resend доставляет личную ссылку. Реквизиты карты обрабатывает Freedom Pay на своей странице. С согласия на аналитику мы храним известные источники и метки кампаний в течение сеанса вкладки и добавляем их к запросам. Внутри CRM по совпадению email сопоставляем подтверждённые подписки с последующими заявками и этапами оплаты. Имя, email, телефон и текст заявки не передаются в аналитику. Изменить решение можно в политике cookies."],
} as const;

const requestPolicy = {
  en: ["Travel requests", "Travel requests are sent to our operator by email using Resend. We store your request in our staff CRM using Supabase. Telegram receives only a request number and a link to the protected record. For mini-guide requests we store the email, language, source, consent and sending history separately in Supabase. Resend sends the PDF. The optional four-email series starts only after email confirmation. Each message includes an unsubscribe link. Cloudflare Turnstile helps protect the form from automated abuse."],
  ru: ["Заявки на путешествия", "Мы отправляем заявки оператору по электронной почте через Resend. Заявка хранится в закрытой CRM команды на Supabase. В Telegram передаём только номер заявки и ссылку на закрытую карточку. Для мини-гида отдельно храним в Supabase адрес, язык, источник, согласие и историю отправки. PDF отправляем через Resend. Серия из четырёх писем начинается только после подтверждения подписки по email. В каждом письме есть ссылка для отписки. Cloudflare Turnstile защищает форму от автоматических отправок."],
} as const;

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const translate = await getTranslator(); const locale = (await params).lang === "ru" ? "ru" : "en"; const [requestTitle, requestBody] = requestPolicy[locale]; const [analyticsTitle, analyticsBody] = analyticsPolicy[locale]; return <LegalLayout eyebrow={translate("KYRGYZSTAN360 · LEGAL")} title={translate("Privacy")} accent={translate("")} intro={translate("How Kyrgyzstan360 handles the information you provide when contacting us.")}><section className="legal-content legal-document">{translate(sections.map(([title, body], index) => <article key={title}><span>{translate(String(index + 1).padStart(2, "0"))}</span><div><h2>{translate(title)}</h2><p>{translate(body)}</p></div></article>))}<article><div><h2>{requestTitle}</h2><p>{requestBody}</p></div></article><article><div>
    <h2>{locale === "ru" ? "Личный кабинет и маршруты" : "Sign-in and trip planning"}</h2>
    <p>{locale === "ru"
      ? "Для входа мы отправляем одноразовую ссылку через Resend. Cloudflare Turnstile защищает форму входа. В закрытом хранилище Vercel находятся временные данные для проверки ссылки, входа и защиты от слишком частых запросов."
      : "Resend delivers your one-time sign-in link. Cloudflare Turnstile protects the sign-in form. Private Vercel storage holds temporary verification, session and rate-limit records."}</p>
    <p>{locale === "ru"
      ? "Для учёта пробного месяца KyrgyzMap сохраняем псевдонимный идентификатор аккаунта, дату первой активации и срок доступа. Ранее выданный год действует до своей даты окончания. Повторный вход не продлевает срок и не подписывает вас на рассылку."
      : "We keep a pseudonymous account ID, first activation date and term to apply the one-month KyrgyzMap trial once. Existing one-year grants keep their original end date. Signing in again does not renew access or subscribe you to marketing."}</p>
    <p>{locale === "ru"
      ? "В записи одноразовой ссылки адрес зашифрован до подтверждения входа, максимум на сутки. Только по вашему согласию сохраняем зашифрованный адрес, язык и дату согласия для одного письма через Resend с предложением полной карты и гайдбука после пробного месяца. Отменить напоминание можно в кабинете. Адрес удаляем из очереди при отмене или отправке, а при сбое — не позднее двух суток после окончания пробного периода."
      : "The sign-in record holds an encrypted address until confirmation, for up to one day. Only with your consent do we keep your encrypted email, language and consent date for one Resend message about full map access and the guidebook after your trial. Cancel in your account. We remove your address from the queue upon cancellation or sending, or within two days of expiry if delivery fails."}</p>
    <p>{locale === "ru"
      ? "Маршруты, избранное и сметы сохраняются в этом браузере. Сервер обрабатывает выбранные точки для расчёта пути, сметы и создания PDF. Мы не ведём на сервере архив ваших поездок. Если вы сами отправите маршрут с заявкой, он станет частью заявки."
      : "Routes, favourites and estimates are saved in this browser. The server processes your stops to calculate directions, estimate costs and generate PDFs. We keep no server-side trip library. If you send a route with an enquiry, it becomes part of that enquiry."}</p>
  </div></article><article><div><h2>{analyticsTitle}</h2><p>{analyticsBody}</p></div></article></section></LegalLayout>; }
