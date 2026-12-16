import {notFound, redirect} from "next/navigation";
import {travelSession} from "@/lib/travel/session";
import emil from "@/lib/travel/emil.json";
import summaries from "@/lib/travel/place-summaries.json";
import Workspace from "../my-travel/Workspace";
import Directory from "../my-travel/Directory";
import "../my-travel/travel.css";
import "./map.css";

export const metadata={title:"KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};
export default async function MapPage({params,searchParams}:PageProps<"/[lang]/map">){
  const {lang}=await params;
  if(lang!=="ru"&&lang!=="en")notFound();
  const {active,account}=await travelSession();
  if(!active||!account)redirect("https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/?lang="+lang);
  const query=await searchParams;
  const index=typeof query.saved==="string"&&/^\d+$/.test(query.saved)?Number(query.saved):-1;
  const saved=account.saved[index];
  const author=emil.find(g=>g.id===query.guide);
  const route=author?{guide:author.id,ids:author.days.flatMap(d=>d.ids).filter((id,i,a)=>a[i-1]!==id)}:saved??account.route;
  const initialView=query.view==="sights"||query.view==="bars"?query.view:
    author||saved||query.view==="trip"?"trip":query.view==="places"?"places":null;
  const descriptions=Object.fromEntries(Object.entries(summaries).map(([id,copy])=>[id,copy[lang]]));
  return <Workspace initialPlace={typeof query.place==="string"&&Object.hasOwn(summaries,query.place)?query.place:""} lang={lang} emil={emil} descriptions={descriptions} initialView={initialView} directory={<Directory lang={lang}/>}
    initialData={{route,saved:account.saved,stars:account.stars}}/>;
}
