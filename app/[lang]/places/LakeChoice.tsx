import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Locale } from "@/lib/i18n";

const choices = {
  "song-kul": {
    href: "/places/kel-suu",
    more: "/guides/song-kul-yurt-packing-list",
    ru: ["Сон-Куль или Кёль-Суу?", "Если в Кочкоре у вас осталась одна свободная ночь и перевал открыт, я бы выбрал юрту на Сон-Куле. К Кёль-Суу лучше ехать отдельно через Нарын. Там нужен пропуск, а от лагеря до озера предстоит ещё идти с проводником.", "Сравнить с Кёль-Суу", "Что взять на ночь в юрте"],
    en: ["Song Kul or Kel Suu?", "With one night to spare from Kochkor and the pass open, I’d stay in a yurt at Song Kul. Allow a separate leg via Naryn for Kel Suu. You’ll need a permit and a guide for the last stretch from camp to the lake.", "Compare Kel Suu Lake", "What to pack for a night in a yurt"],
    fr: ["Son-Koul ou Kel-Suu ?", "Si vous avez une nuit à partir de Kotchkor et que le col est ouvert, je choisirais une yourte à Son-Koul. Pour Kel-Suu, prévoyez une étape à part via Naryn. Il faut un permis et un guide pour rejoindre le lac depuis le camp.", "Découvrir le lac Kel-Suu", "Que mettre dans son sac pour la nuit en yourte ?"],
    it: ["Song-Kul o Kel-Suu?", "Se parti da Kochkor, hai una sola notte libera e il passo è aperto, sceglierei una yurta sul Song-Kul. Per il Kel-Suu prevedi una tappa a parte via Naryn. Servono un permesso e una guida per raggiungere il lago dal campo.", "Scopri il lago Kel-Suu", "Cosa portare per una notte in yurta"],
  },
  "kel-suu": {
    href: "/places/song-kul",
    more: "/tours/kel-suu-winter-expedition",
    ru: ["Когда выбрать Кёль-Суу?", "Если хочется увидеть узкое ущелье с воды, я бы оставил в летнем маршруте запасной день на случай непогоды. Зимой планируем отдельную экспедицию без лодки. А если хочется выйти утром из юрты прямо к открытым пастбищам, летом я советую Сон-Куль.", "Посмотреть Сон-Куль", "Как проходит зимняя экспедиция на Кёль-Суу"],
    en: ["Summer or winter at Kel Suu Lake?", "To see the narrow gorge from a boat, I’d keep a spare summer day in case the weather turns. The winter expedition is a separate trip without a boat ride. For a summer morning with open pasture right outside your yurt, I’d choose Song Kul.", "Explore Song Kul Lake", "See the winter expedition to Kel Suu"],
    fr: ["Kel-Suu en été ou en hiver ?", "Pour voir les gorges depuis une barque, gardez une journée de marge en été en cas de mauvais temps. L’expédition hivernale suit un autre programme, sans bateau. Pour vous réveiller sous la yourte au milieu des alpages, je vous conseille Son-Koul en été.", "Découvrir le lac Son-Koul", "L’expédition hivernale à Kel-Suu"],
    it: ["Kel-Suu in estate o in inverno?", "Per vedere la gola dalla barca, in estate terrei un giorno di riserva in caso di maltempo. La spedizione invernale ha un programma diverso, senza barca. Se vuoi svegliarti in yurta tra i pascoli, ti consiglio il Song-Kul in estate.", "Scopri il lago Song-Kul", "La spedizione invernale al Kel-Suu"],
  },
};

export default function LakeChoice({ lang, slug }: { lang: Locale; slug: keyof typeof choices }) {
  const choice = choices[slug];
  const [title, advice, other, details] = choice[lang];
  return <section className="place-choice">
    <h2>{title}</h2>
    <p>{advice}</p>
    <LocalizedAnchor className="k360-text-link" href={choice.href}>{other} →</LocalizedAnchor>
    <LocalizedAnchor className="k360-text-link" href={choice.more}>{details} →</LocalizedAnchor>
  </section>;
}
