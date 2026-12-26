import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { Title } from "./Title";

export function Hero() {
  return (
    <section className="c-hero section container">
      <div className="row middle-xs">
        <div className="hero__content col-xs-12 col-sm-7">
          <Title as="h1" immediate className="content__title">
            {hero.title}
          </Title>
          <FadeIn as="p" className="hero__text" delay={250} immediate>
            {hero.text}
          </FadeIn>
          <div className="hero__actions">
            <FadeIn delay={350} immediate>
              <Link className="c-button" href={hero.linkOne.href}>
                {hero.linkOne.title}
              </Link>
            </FadeIn>
            <FadeIn delay={450} immediate>
              <Link className="c-link c-link--secondary" href={hero.linkTwo.href}>
                {hero.linkTwo.title}
              </Link>
            </FadeIn>
          </div>
        </div>
        <FadeIn className="col-xs-12 col-sm-5 hero__visual" delay={150} immediate>
          <Image className="hero__image" src={hero.image} alt={hero.imageAlt} width={900} height={1000} sizes="(max-width: 800px) 90vw, 40vw" preload fetchPriority="high" />
        </FadeIn>
      </div>
      <a className="hero__scroll" href="#about" aria-label="Scroll naar beneden">
        <FadeIn as="span" className="scroll__icon" delay={700} immediate>
          <svg width="29" height="45" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="27" height="43" rx="13.5" stroke="#41418C" strokeWidth="2" />
            <rect className="scroll__mouse" x="11" y="7" width="6" height="10" rx="3" fill="#41418C" />
          </svg>
        </FadeIn>
      </a>
    </section>
  );
}
