import Invitation from "./Invitation";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "KyrgyzMap · Kyrgyzstan360",
  robots: {index:false, follow:false},
  referrer: "no-referrer",
};

export default async function SharedTripPage({params}:{params:Promise<{lang:string}>}) {
  const {lang} = await params;
  return <Invitation lang={lang} />;
}
