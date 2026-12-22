import type {Locale} from "./i18n";
import {weekendCopy} from "./winter-weekends";
import {kelSuuPhotoCredit,kelSuuWinterCopy,kelSuuWinterImages,kelSuuWinterSlug} from "./kel-suu-winter";
import {enilchekWinterCopy,enilchekWinterImage,enilchekWinterSlug,enilchekPhotoCredit} from "./enilchek-winter";
import type {TravelIdea} from "./travel-ideas";

export type WinterOffer = TravelIdea & {category:"ski"|"expedition";duration:string;price:string;priceLabel:string;description:string;note?:string};
export const winterExperiencePath="/experiences/skiing-freeride";

export function winterOffers(lang:Locale):WinterOffer[]{
  const ru=lang==="ru";
  const k=kelSuuWinterCopy(lang),e=enilchekWinterCopy(lang);
  const weekends=(["ski-weekend-bishkek","ski-weekend-almaty"] as const).map((slug):WinterOffer=>{
    const c=weekendCopy(slug,lang);
    return {category:"ski",href:"/tours/"+slug,title:c.title,image:c.image,alt:c.photoAlt,duration:c.duration,price:c.price,priceLabel:c.priceLabel,description:lang === "it" ? "Due giorni sugli sci o sullo snowboard, trasferimenti di andata e ritorno e due notti a Karakol. Se vuoi, puoi passare la serata alle terme." : ru?"Два дня катания, трансфер и проживание в Караколе. Горячие источники по желанию.":"Two riding days, round-trip transfers and accommodation in Karakol. Optional hot springs.",note:lang === "it" ? "Tariffe per le festività su richiesta." : ru?"Праздничные даты — цена по запросу.":"Holiday rates on request."};
  });
  return [...weekends,
    {category:"ski",href:"/winter-freeride",title:lang === "it" ? "Freeride a Jyrgalan e Karakol" : ru?"Фрирайд в Джыргалане и Караколе":"Jyrgalan & Karakol freeride",image:"/winter/expedition/powder-rider.jpg",alt:lang === "it" ? "Snowboarder su un pendio innevato" : ru?"Сноубордист на снежном склоне":"Snowboarder on a snowy slope",duration:lang === "it" ? "8 giorni / 7 notti" : ru?"8 дней / 7 ночей":"8 days / 7 nights",price:"196 300 KGS (≈ $2,245 / €2,090)",priceLabel:lang === "it" ? "per spedizione privata" : ru?"за частную экспедицию":"per private expedition",description:lang === "it" ? "Due giorni in pista e due giornate di freeride con risalita in gatto delle nevi. Per sciatori e snowboarder esperti." : ru?"Два дня на курортах и два плановых дня кэтски-фрирайда. Программа для райдеров с опытом.":"Two resort days and two planned cat-ski freeride days. For experienced riders."},
    {category:"expedition",href:"/tours/"+kelSuuWinterSlug,title:k.title,image:kelSuuWinterImages.lake,imagePosition:"50% 80%",alt:k.lakeAlt,imageNote:k.imageNote,imageCredit:kelSuuPhotoCredit,duration:k.duration,price:k.price,priceLabel:k.priceLabel,description:lang === "it" ? "Con due fuoristrada percorriamo le piste d’alta quota fino al lago ghiacciato tra le pareti di roccia." : ru?"Два внедорожника, высокогорное бездорожье и замёрзшее озеро среди скал.":"Two off-road vehicles, remote mountain roads and a frozen lake among cliffs.",note:k.leadTime},
    {category:"expedition",href:"/tours/"+enilchekWinterSlug,title:e.title,image:enilchekWinterImage,alt:e.imageAlt,imageNote:lang === "it" ? "Settembre 2016 (autunno)" : ru?"Сентябрь 2016 (осень)":"September 2016 (autumn)",imageCredit:enilchekPhotoCredit,duration:e.duration,price:e.price,priceLabel:e.priceLabel,description:lang === "it" ? "I canyon dell’Issyk-Kul, Karakol, la valle del Sary-Jaz, l’antico villaggio minerario e le sorgenti termali." : ru?"Каньоны Иссык-Куля, Каракол, долина Сары-Джаз, заброшенный посёлок и горячие источники.":"Issyk-Kul canyons, Karakol, Sary-Jaz Valley, the former mining settlement and hot springs.",note:e.leadTime},
  ];
}
