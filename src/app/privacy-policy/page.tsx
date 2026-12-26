import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy" };

// Placeholder copy: replace with reviewed text before launch.
export default function PrivacyPage() {
  return (
    <TextPage title="Privacy policy">
      <p>
        <em>Dit is een voorbeeldtekst.</em>
      </p>
      <h2>Welke gegevens</h2>
      <p>Vul je het contactformulier in, dan ontvangen wij je naam, e-mailadres en bericht.</p>
      <h2>Waarvoor</h2>
      <p>We gebruiken deze gegevens alleen om je vraag te beantwoorden.</p>
      <h2>Vragen</h2>
      <p>
        Wil je je gegevens inzien of laten verwijderen? Mail naar{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </TextPage>
  );
}
