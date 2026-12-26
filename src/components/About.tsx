import { about } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { Title } from "./Title";

export function About() {
  return (
    <section id="about" className="section section--framed">
      <div className="section__frame">
        <div className="row center-xs">
          <div className="col-xs-12 col-sm-8">
            <Title className="about__title" sand>
              {about.title}
            </Title>
            <FadeIn as="p" className="about__description" delay={120}>
              {about.text}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
