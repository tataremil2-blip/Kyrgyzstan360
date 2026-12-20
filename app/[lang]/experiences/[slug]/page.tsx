import { activityPhotos } from "@/lib/activity-photos";
import { jeepClips, eastClips } from "@/lib/field-clips";
import FieldClips from "../../FieldClips";
import JourneyPhotoAlbum from "../../journeys/[slug]/JourneyPhotoAlbum";
import Messengers from "../../Messengers";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { activities, activityContent, getActivity } from "@/lib/activities";
import { isLocale } from "@/lib/i18n";
import "./experience.css";
import WinterExperiences from "./WinterExperiences";

export function generateStaticParams() { return activities.map(activity => ({slug:activity.slug})); }

export default async function ExperiencePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const activity = getActivity(slug);
  if (!activity) notFound();
  if (slug === "skiing-freeride") return <WinterExperiences lang={lang} />;
  const copy = activityContent(activity, lang);
  const photos = activityPhotos[slug];
  const ru = lang === "ru";
  return <main className="experience-page">
    <section className="experience-hero">
      <Image src={activity.image} alt="" fill priority sizes="100vw" />
      <div>
        <LocalizedAnchor href="/#styles">← {copy.back}</LocalizedAnchor>
        <p>{ru ? "ВПЕЧАТЛЕНИЯ" : "EXPERIENCES"}</p>
        <h1>{copy.title}</h1>
      </div>
    </section>
    <section className="experience-copy">
      <p className="experience-lead">{copy.summary}</p>
      <p>{copy.description}</p>
      <p>{copy.availabilityNote}</p>
      <LocalizedAnchor className="experience-cta" href={`/plan-your-trip?trip=${encodeURIComponent(copy.title)}&from=/${lang}/experiences/${slug}`}>{copy.cta} →</LocalizedAnchor>
      <Messengers trip={copy.title} />
    </section>
    {photos && <JourneyPhotoAlbum heading={ru ? "Фотографии из поездок" : "Photos from our trips"} images={photos} locale={lang} />}
    {slug === "4x4-expeditions" && <FieldClips lang={lang} clips={jeepClips}
      title={ru ? "Горные дороги с высоты" : "Mountain roads from above"} />}
    {slug === "nature-photography" && <FieldClips lang={lang} clips={eastClips}
      title={ru ? "По ущельям Иссык-Куля" : "The valleys around Issyk-Kul"} />}
  </main>;
}
