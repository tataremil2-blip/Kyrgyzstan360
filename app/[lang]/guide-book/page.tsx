import { digitalTerms } from "@/lib/payments/policy.mjs";
import SiteMark from "@/app/[lang]/SiteMark";
import MapUpdates from "../MapUpdates";
import {travelSession} from "@/lib/travel/session";
import { lang } from "next/root-params";
import Image from "next/image";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { guideBookProduct as product } from "./product";
import "./guide-book.css";

export default async function GuideBookPage() {
  const ru = (await lang()) === "ru";
  const t = (en: string, ruText: string) => ru ? ruText : en;
  const session = await travelSession();
  const format = t("72 pages · PDF in English", "72 страницы · PDF на английском");
  const price = ru ? product.priceRu : product.price;
  const locale = ru ? "ru" : "en";
  const packagePrice = price + " (" + product.usd + ")";
  const status = session.enabled ? t("Preview only. Try a bank transfer order without paying.", "Предпросмотр. Можно оформить пробный заказ без оплаты.") : t("Sales are paused while we connect Freedom Pay. No payments are being taken.",
    "Подключаем Freedom Pay. До открытия продаж оплату за пакет не принимаем.");
  const availability = session.active ? t("Demo access active", "Демодоступ открыт") : status;
  const routes = [
    ["2", t("Bishkek and the foothills", "Бишкек и предгорья")],
    ["3", t("Silk Roads and a night in the valley", "Шёлковый путь и ночь в долине")],
    ["4", t("South shore of Issyk-Kul", "Южный берег Иссык-Куля")],
    ["5", t("Bishkek to Karakol", "Из Бишкека в Каракол")],
    ["7", t("Around Issyk-Kul", "Вокруг Иссык-Куля")],
    ["10", t("Issyk-Kul and Song-Köl", "Иссык-Куль и Сон-Куль")],
    ["12", t("Eastern loop via Naryn", "По востоку через Нарын")],
    ["14", t("Naryn pastures and both shores", "Пастбища Нарына и оба берега Иссык-Куля")],
    ["21", t("All four areas with an optional remote detour", "Все четыре направления с выездом в отдалённые места по желанию")],
  ];
  const questions = [
    [t("How do I get my map and guidebook?", "Как я получу карту и гайдбук?"), t("When sales open, sign in with your email before paying. Once payment is confirmed, open My account with that same email on any device to use the full map and download the English PDF.", "После открытия продаж войдите по электронной почте перед покупкой. После подтверждения оплаты войдите в личный кабинет с той же почтой на любом устройстве. Там можно будет открыть полную карту и скачать гайдбук на английском в PDF.")],
    [t("How long does access last? Can I get a refund?", "Сколько действует доступ и можно ли вернуть деньги?"), digitalTerms[locale]],
    [t("Can I read it in Russian?", "Есть ли версия на русском?"), t("The 2027 PDF is in English only. Changing the language of this page does not change the book.", "Издание 2027 года доступно только на английском. Язык сайта не меняет язык книги.")],
    [t("Can I use it offline?", "Можно читать без интернета?"), t("Yes. Download the PDF to your phone before you leave. Save maps separately for offline navigation. Links to external sites need a connection.", "Да. Заранее скачайте PDF на телефон. Для навигации сохраните карты отдельно. Чтобы открыть внешние ссылки, понадобится интернет.")],
    [t("Does the price include a tour?", "В стоимость входит тур?"), t("The bundle is for independent travel. You arrange transport, stays and permits yourself. Check seasonal access before departure.", "Пакет рассчитан на самостоятельную поездку. Транспорт, ночлег и пропуска нужно организовать самостоятельно. Перед выездом уточните, открыты ли дороги.")],
    [t("Can I unlock the map today?", "Можно открыть все места уже сейчас?"), t("You can explore the public map today. Paid access is not yet available. The nine suggested itineraries are part of the book.", "Сейчас можно изучить открытую карту. Покупка полного доступа пока недоступна. Девять готовых маршрутов уже есть в книге.")],
  ];
  return <main className="guide-page">
    <header className="gb-header k360-header">
      <LocalizedAnchor className="k360-brand" href="/">
        <SiteMark/>
      </LocalizedAnchor>
      <nav aria-label={t("Guidebook", "Путеводитель")}>
        <a href="#access">{t("Full access", "Полный доступ")}</a>
        <a href="#edition">{t("Itineraries", "Маршруты")}</a>
        <a href="#questions">{t("Questions", "Вопросы")}</a>
      </nav>
      <LanguageSwitcher inline />
    </header>
    <div className="gb-wrap">
      <section className="gb-hero" id="overview">
        <div>
          <p className="gb-label">{t("Emil Zakirov · 2027 edition", "Эмиль Закиров · Издание 2027")}</p>
          <h1>{t("Kyrgyzstan travel guide", "Путеводитель по Кыргызстану")}</h1>
          <p className="gb-lead">{t("Choose from 70 places and nine itineraries. Plan a weekend in Bishkek or take three weeks to explore Chuy, Naryn and Issyk-Kul.", "70 мест и 9 маршрутов для самостоятельной поездки. Проведите выходные в Бишкеке или выделите три недели на Чуйскую область, Нарын и Иссык-Куль.")}</p>
          <p className="gb-format">{format}<br /><a href="#updates">{t("One year of map updates included", "Обновления карты на год без доплаты")} ↓</a></p>
          <div className="gb-buy">{session.enabled ? <a className="gb-action" href={"/"+locale+"/my-travel"+(session.active?"":"?next=view%3Dplaces")}>{session.active?t("My travels","Мои путешествия"):t("Get full access","Оформить полный доступ")} →</a> : <a className="gb-action" href="#access">{t("Explore the bundle","Что войдёт в пакет")} ↓</a>}<a href="#why">{t("Read a sample", "Посмотреть пример")} ↓</a></div>
          <small>{packagePrice+" · "+availability}</small>
        </div>
        <Image src="/guide-2027.webp" alt={product.name} width={1024} height={1024} priority sizes="(max-width: 760px) 70vw, 480px"/>
      </section>
      <section className="gb-sample" id="access">
        <div>
          <p className="gb-label">{t("Coming soon · KyrgyzMap + guidebook", "Скоро · KyrgyzMap и путеводитель")}</p>
          <h2>{t("From map pins to a PDF itinerary", "От точек на карте до маршрута в PDF")}</h2>
          <p>{t("Start with a route from the book or build your own around the places you want to see. Here’s what we’re preparing for full access.", "За основу можно будет взять маршрут из книги или начать с мест, о которых давно мечтали. Вот что мы готовим для полного доступа.")}</p>
          <div className="gb-buy"><LocalizedAnchor className="gb-action" href={session.enabled?"/map":"/#map"}>{session.active?t("Open KyrgyzMap","Открыть KyrgyzMap"):t("Explore the public map", "Посмотреть открытую карту")} →</LocalizedAnchor></div>
        </div>
        <article>
          <h3>{t("01 · Unlock all locations", "01 · Откройте все точки")}</h3>
          <p>{t("Explore the full collection, from popular lakes to lesser-known valleys and viewpoints.", "Вам будет доступна вся подборка KyrgyzMap, от известных озёр до малоизвестных ущелий и смотровых площадок.")}</p>
          <h3>{t("02 · Plan your own route", "02 · Составьте свой маршрут")}</h3>
          <p>{t("Pick your stops and arrange them in the order you want. Check driving distances and travel times as you go.", "Выберите места и расставьте их в удобном порядке. Карта покажет расстояние по дорогам и время в пути.")}</p>
          <h3>{t("03 · Receive your PDF", "03 · Получите маршрут в PDF")}</h3>
          <p>{t("Download a PDF of your itinerary from the full map. Save it to your phone before you lose reception.", "В полной версии карты можно скачать свой маршрут в PDF. Сохраните его на телефон перед выездом в горы.")}</p>
        </article>
      </section>
      <MapUpdates ru={ru} />
      <section id="inside">
        <p className="gb-label">{t("Inside the guide", "Что внутри")}</p>
        <h2>{t("From a wish list to a day plan", "Как собрать поездку по дням")}</h2>
        <div className="gb-grid">
          {[
            ["mountain-overlook",t("Pick your stops", "Выберите остановки"),t("Each entry pairs a place with a suggested visit length and season. See where a short stop fits and where to leave half a day.", "В описании каждого места есть сезон и время на осмотр. Сразу видно, где хватит получаса, а куда лучше приехать на полдня.")],
            ["winding-mountain-road",t("Connect the dots", "Рассчитайте дорогу"),t("Compare the two shores of Issyk-Kul, check mountain access and decide where to break up a long drive.", "Сравните два берега Иссык-Куля, проверьте особенности горных дорог и решите, где разбить длинный переезд на два дня.")],
            ["yurt-sunset",t("Plan each night", "Продумайте ночлег"),t("Compare yurt camps and guesthouses. Check what to ask your host, when to carry cash and where to plan for limited reception.", "Сравните юрточные лагеря и гостевые дома. Узнайте, что уточнить у хозяев, когда пригодятся наличные и где могут быть перебои со связью.")],
          ].map(([photo,title,body])=><article key={photo}>
            <Image src={`/journeys/12-days/${photo}.jpeg`} alt="" width={500} height={300} sizes="(max-width: 760px) 95vw, 370px"/>
            <h3>{title}</h3><p>{body}</p>
          </article>)}
        </div>
      </section>
      <section id="why" className="gb-sample">
        <div>
          <p className="gb-label">{t("A closer look · Page 16", "Пример из книги · Страница 16")}</p>
          <h2>{t("A morning at Osh Bazaar", "Утро на Ошском рынке")}</h2>
          <p>{t("How much time should you set aside? What should you bring? Here’s how one entry helps you plan your first morning in Bishkek.", "Сколько времени заложить на рынок и что взять с собой? Вот как выглядит одна остановка в Бишкеке в пересказе на русском.")}</p>
        </div>
        <article>
          <strong>{t("Bishkek · 1–2 hours · Year-round", "Бишкек · 1–2 часа · Круглый год")}</strong>
          <p>{t("Come early for fresh bread, spices and fruit for a picnic. Leave time for lunch nearby. Check holiday opening hours before you go.", "Загляните с утра за свежими лепёшками, специями и фруктами для пикника. После рынка можно пообедать рядом. В праздники заранее уточните часы работы.")}</p>
          <p>{t("Bring small bills in som and agree on a specific exit with your driver so you can find each other in the crowd.", "Возьмите мелкие купюры в сомах и заранее договоритесь с водителем, у какого выхода встретитесь. В толпе так проще найти друг друга.")}</p>
        </article>
      </section>
      <section id="edition" className="gb-routes">
        <div><p className="gb-label">{t("Pages 53–67", "Страницы 53–67")}</p>
          <h2>{t("Nine routes, from 2 to 21 days", "Девять маршрутов от 2 до 21 дня")}</h2>
          <p>{t("Each outline gives you a starting point for your own trip. With a week, follow the lake through Cholpon-Ata and Karakol. With ten days, add a stay at Song-Köl.", "В книге каждый маршрут разбит по дням. За неделю можно объехать Иссык-Куль через Чолпон-Ату и Каракол. Если есть десять дней, добавьте ночёвку на Сон-Куле.")}</p>
          <Image src="/journeys/12-days/son-kul-lake.jpeg" width={600} height={310} sizes="(max-width:760px) 95vw, 490px" alt={t("Song-Köl lake", "Озеро Сон-Куль")}/>
        </div>
        <ul>{routes.map(([days,title])=><li key={days}><strong>{days} {t("days",days==="21"?"день":Number(days)<5?"дня":"дней")}</strong>{title}</li>)}</ul>
      </section>
      <section id="purchase" className="gb-purchase">
        <div><h2>{t("KyrgyzMap and the 2027 guide", "KyrgyzMap и путеводитель 2027")}</h2>
          <p>{format} · {t("9 book itineraries + 10 routes by Emil online · 1 year · No automatic renewal", "9 маршрутов в книге и 10 от Эмиля в кабинете · 1 год без автопродления")}</p>
          <small>{packagePrice+" · "+availability}</small>
          <p>{digitalTerms[locale]}</p>
        </div>
        <div><LocalizedAnchor className="gb-action" href={session.enabled?"/map":"/#map"}>{t("Open the map","Открыть карту")} →</LocalizedAnchor><LocalizedAnchor href="/terms#guidebook">{t("Payment and refunds","Оплата и возврат")}</LocalizedAnchor></div>
      </section>
      <section id="questions">
        <h2>{t("Before you buy", "Вопросы перед покупкой")}</h2>
        {questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </div>
  </main>;
}
