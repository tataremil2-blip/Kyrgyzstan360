import type {ActiveCatalog} from "./active-catalog";

type Day = ActiveCatalog["guides"][number]["days"][number];

export default function Guidebook({lang,day}:{lang:"ru" | "en" | "it" | "fr";day:Day}) {
  return <>
    {day[lang].split("\n\n").map((paragraph,j)=><p key={j}>{paragraph}</p>)}
    {"links" in day && day.links && <div className="km-guide-links">
      {day.links.map(link=><a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
        {link[lang]} <span aria-hidden="true">↗</span>
      </a>)}
    </div>}
  </>;
}
