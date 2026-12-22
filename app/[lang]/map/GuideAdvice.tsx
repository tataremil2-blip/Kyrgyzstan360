import {guideAdvice} from "@/lib/travel/guide-access.mjs";
import "./guide-advice.css";

type Props = {ids:string[]; lang:"ru" | "en" | "it" | "fr"; place?:boolean};

export default function GuideAdvice({ids,lang,place=false}:Props){
  const notes=guideAdvice(ids);
  if(!notes.length)return null;
  const ru=lang==="ru";
  return <section className="km-guide-advice" aria-label={ru?"Советы гида":lang === "fr" ? "Conseils du guide" : lang === "it" ? "I consigli della guida" : "Guide tips"}>
    {notes.map(note=>{
      const name=note.place[lang];
      const message=ru
        ? "Здравствуйте, Эмиль! Меня интересует направление «"+name+"». "+(note.seasonalTrip?"Подскажите, когда лучше ехать и какой тур можно выбрать?":"Поможете с пропуском и выбором тура?")
        : lang === "fr" ? "Bonjour Emil ! Je prévois un voyage à " + name + ". " + (note.seasonalTrip ? "Pouvez-vous me conseiller des dates et des circuits ?" : "Pouvez-vous m’aider à obtenir un permis pour la zone frontalière et à choisir un circuit ?") : lang === "it" ? "Ciao Emil! Sto organizzando un viaggio a "+name+". "+(note.seasonalTrip?"Mi consigli le date e un tour?":"Mi aiuti con il permesso e la scelta del tour?") : "Hi Emil! I’m planning a trip to "+name+". "+(note.seasonalTrip?"Could you advise on dates and tours?":"Can you help me arrange a border permit and choose a tour?");
      return <details key={name} open={place}>
        <summary>
          <span><strong>{name}</strong>{note.headline[lang]}</span>
        </summary>
        {note.text[lang].map(line=><p key={line}>{line}</p>)}
        {note.checkpoint&&<a href="https://digitalborder.gps.gov.kg/" target="_blank" rel="noopener noreferrer">
          {ru?"Сведения о КПП · Погранслужба КР":lang === "fr" ? "Postes de contrôle · Service des frontières du Kirghizistan" : lang === "it" ? "Valichi di frontiera · Servizio di frontiera kirghiso" : "Checkpoints · Kyrgyz Border Service"}
        </a>}
        {note.contact&&<a href={"https://wa.me/996557444225?text="+encodeURIComponent(message)}
          target="_blank" rel="noopener noreferrer">{note.contact[lang]} · WhatsApp</a>}
      </details>;
    })}
  </section>;
}
