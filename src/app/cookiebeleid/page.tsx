import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = { title: "Cookiebeleid" };

// Placeholder copy: replace with reviewed text before launch.
export default function CookiePage() {
  return (
    <TextPage title="Cookiebeleid">
      <p>
        <em>Dit is een voorbeeldtekst.</em>
      </p>
      <p>Deze website plaatst geen cookies en gebruikt geen trackers of statistieken van derden.</p>
      <p>Verandert dat, dan leggen we op deze pagina uit welke cookies we gebruiken en waarom.</p>
    </TextPage>
  );
}
