import { FadeIn } from "./FadeIn";
import { RevealText } from "./RevealText";

type Props = { as?: "h1" | "h2"; className?: string; sand?: boolean; immediate?: boolean; children: string };

/** Section heading that slides in word by word, with the sparkle hanging off its last letter. */
export function Title({ as = "h2", className = "", sand = false, immediate, children }: Props) {
  const words = children.split(" ");
  const lastWord = words.pop() ?? "";

  return (
    <FadeIn as={as} className={`c-title ${className}`.trim()} immediate={immediate} textOnly>
      {words.length > 0 && (
        <>
          <RevealText>{words.join(" ")}</RevealText>{" "}
        </>
      )}
      <span className="title__end">
        <RevealText offset={words.length}>{lastWord}</RevealText>
        <span className="title__icon">
          <img src={sand ? "/images/sparkle-sand.svg" : "/images/sparkle.svg"} alt="" width={35} height={35} />
        </span>
      </span>
    </FadeIn>
  );
}
