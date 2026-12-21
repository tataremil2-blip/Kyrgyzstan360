import type {ActiveCatalog} from "./active-catalog";

type Guide = ActiveCatalog["guides"][number];
type Props = {lang:"en"|"ru"; guide:Guide; name:(id:string)=>string};

export default function Guidebook({lang,guide,name}:Props) {
  return <div className="km-guide-days">
    {guide.days.map((day,i)=><article className="ready-tour-day" key={i}>
      <h4>{lang==="ru"?"День ":"Day "}{i+1}{day.ids.length>0 && " · "+day.ids.map(name).join(" → ")}</h4>
      {day[lang].split("\n\n").map((paragraph,j)=><p key={j}>{paragraph}</p>)}
      {"links" in day && day.links && <div className="km-guide-links">
        {day.links.map(link=><a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
          {link[lang]} <span aria-hidden="true">↗</span>
        </a>)}
      </div>}
    </article>)}
  </div>;
}
