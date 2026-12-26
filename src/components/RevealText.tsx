import { type CSSProperties, Fragment } from "react";

/** Milliseconds between words. */
const STAGGER = 50;

type Props = {
  children: string;
  /** Number of words that come before this text in the same heading. */
  offset?: number;
};

/**
 * Slides each word up from behind its own mask, one after the other.
 * Plays together with the FadeIn, RevealHeading or Title around it.
 */
export function RevealText({ children, offset = 0 }: Props) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="word">
        <span className="word__inner" style={{ "--word-delay": `${(offset + index) * STAGGER}ms` } as CSSProperties}>
          {word}
        </span>
      </span>
    </Fragment>
  ));
}
