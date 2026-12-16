import { lang } from "next/root-params";
import Image from "next/image";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { guideBookProduct as product } from "./product";
import "./guide-book.css";

export default async function GuideBookPage() {
  const ru = (await lang()) === "ru";
  const t = (en: string, ruText: string) => ru ? ruText : en;
  const format = t("72 pages · PDF in English", "72 страницы · PDF на английском");
  const price = t("1,300 KGS", "1 300 сом");
  const checkout = <a className="gb-action" href={product.checkoutUrl}>
    {t("Buy on EXNO", "Купить на EXNO")} · {t("$14.99", "$14,99")} <span aria-hidden="true">↗</span>
  </a>;
  const charge = t("EXNO charges US$14.99. Your bank’s exchange rate and any tax shown at checkout determine the final cost in som.",
    "EXNO спишет $14,99 плюс налог, если он указан при оплате. Сумма в сомах зависит от курса вашего банка.");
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
    [t("Can I read it in Russian?", "Есть ли версия на русском?"), t("The 2027 PDF is in English only. Changing the language of this page does not change the book.", "Издание 2027 года доступно только на английском. Язык сайта не меняет язык книги.")],
    [t("Can I use it offline?", "Можно читать без интернета?"), t("Yes. Download the PDF to your phone before you leave. Save maps separately for offline navigation. Links to external sites need a connection.", "Да. Заранее скачайте PDF на телефон. Для навигации сохраните карты отдельно. Чтобы открыть внешние ссылки, понадобится интернет.")],
    [t("Does the price include a tour?", "В стоимость входит тур?"), t("You’re buying the digital guide. You arrange transport, stays and permits yourself. Check seasonal access before departure.", "Вы покупаете электронную книгу. Транспорт, ночлег и пропуска нужно организовать самостоятельно. Перед выездом уточните, открыты ли дороги.")],
    [t("Where will I find my download?", "Как получить книгу после оплаты?"), t("EXNO shows the download after payment and emails you a link. Check your spam folder if it doesn’t arrive. EXNO’s refund policy applies.", "После оплаты EXNO покажет кнопку скачивания и пришлёт ссылку на почту. Если письма нет, проверьте папку «Спам». Для покупки действуют условия возврата EXNO.")],
  ];
  return <main className="guide-page">
    <header className="gb-header k360-header">
      <LocalizedAnchor className="k360-brand" href="/">
        <svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>
        Kyrgyzstan<span>360</span>
      </LocalizedAnchor>
      <nav aria-label={t("Guidebook", "Путеводитель")}>
        <a href="#inside">{t("Inside the guide", "Что внутри")}</a>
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
          <p className="gb-format">{format}</p>
          <div className="gb-buy">{checkout}<a href="#why">{t("Read a sample", "Посмотреть пример")} ↓</a></div>
          <small>≈ {price}. {charge}</small>
        </div>
        <Image src="/guide-2027.webp" alt={product.name} width={1024} height={1024} priority sizes="(max-width: 760px) 70vw, 480px"/>
      </section>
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
        <div><h2>{t("Take the guide with you", "Возьмите путеводитель в дорогу")}</h2>
          <p>{format} · {t("Download link by email", "Ссылка на скачивание придёт на почту")}</p>
          <small>≈ {price}. {charge}</small>
        </div>
        <div>{checkout}<LocalizedAnchor href="/terms#payment">{t("Payment and refunds","Оплата и возврат")}</LocalizedAnchor></div>
      </section>
      <section id="questions">
        <h2>{t("Before you buy", "Вопросы перед покупкой")}</h2>
        {questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </div>
  </main>;
}
