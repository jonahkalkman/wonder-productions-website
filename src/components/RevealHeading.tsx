import { FadeIn } from "./FadeIn";
import { RevealText } from "./RevealText";

type Props = { as: "h1" | "h2" | "h3"; id?: string; className?: string; immediate?: boolean; delay?: number; children: string };

/** Heading that slides in word by word. */
export function RevealHeading({ children, ...rest }: Props) {
  return (
    <FadeIn textOnly {...rest}>
      <RevealText>{children}</RevealText>
    </FadeIn>
  );
}
