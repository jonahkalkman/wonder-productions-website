import { FadeIn } from "./FadeIn";

type Props = { as?: "h1" | "h2"; className?: string; sand?: boolean; children: string };

/** Section heading with the sparkle hanging off its last letter. */
export function Title({ as = "h2", className = "", sand = false, children }: Props) {
  return (
    <FadeIn as={as} className={`c-title ${className}`.trim()}>
      {children}
      <span className="title__icon">
        <img src={sand ? "/images/sparkle-sand.svg" : "/images/sparkle.svg"} alt="" width={35} height={35} />
      </span>
    </FadeIn>
  );
}
