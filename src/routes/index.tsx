import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "No FYR – xABCDE Tactical Trainer" },
    { name: "description", content: "Interaktives xABCDE-Training mit Sprachsteuerung, Einsatzszenarien und strukturiertem Debriefing." },
    { property: "og:title", content: "No FYR – xABCDE Tactical Trainer" },
    { property: "og:description", content: "Trainiere Untersuchung, Massnahmen und RTW-Uebergabe mit deinem virtuellen Buddy." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <iframe
    title="No FYR Tactical Trainer"
    src="/trainer/index.html"
    allow="microphone; autoplay; screen-wake-lock"
    className="trainer-frame"
  />;
}
