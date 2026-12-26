import { FadeIn } from "@/components/FadeIn";
import { RevealHeading } from "@/components/RevealHeading";
import { TextPage } from "@/components/TextPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

// Placeholder copy: replace with reviewed text before launch, then remove noindex.
export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "Lees hoe Wonder Productions omgaat met de gegevens die je via het contactformulier deelt.",
  path: "/privacy-policy",
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy policy">
      <FadeIn as="p">
        <em>Dit is een voorbeeldtekst.</em>
      </FadeIn>
      <RevealHeading as="h2">Welke gegevens</RevealHeading>
      <FadeIn as="p">Vul je het contactformulier in, dan ontvangen wij je naam, e-mailadres en bericht.</FadeIn>
      <RevealHeading as="h2">Waarvoor</RevealHeading>
      <FadeIn as="p">We gebruiken deze gegevens alleen om je vraag te beantwoorden.</FadeIn>
      <RevealHeading as="h2">Vragen</RevealHeading>
      <FadeIn as="p">
        Wil je je gegevens inzien of laten verwijderen? Mail naar{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </FadeIn>
    </TextPage>
  );
}
