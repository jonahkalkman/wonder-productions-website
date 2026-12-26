import { TextPage } from "@/components/TextPage";
import { pageMetadata } from "@/lib/seo";

// Placeholder copy: replace with reviewed text before launch, then remove noindex.
export const metadata = pageMetadata({
  title: "Cookiebeleid",
  description: "Lees welke cookies de website van Wonder Productions gebruikt.",
  path: "/cookiebeleid",
  noindex: true,
});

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
