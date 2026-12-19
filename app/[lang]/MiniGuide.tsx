import { miniGuideMode } from "@/lib/email-leads/mini-guide-config";
import MiniGuideDialog from "./MiniGuideDialog";

export default function MiniGuide() {
  return <MiniGuideDialog mode={miniGuideMode()} />;
}
