import Image from "next/image";
import { procedure } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { RevealText } from "./RevealText";
import { Title } from "./Title";

export function Procedure() {
  return (
    <section id="procedure" className="section section--follow container">
      <Title className="section__title">{procedure.title}</Title>
      <div className="procedure__steps">
        {procedure.items.map((item, index) => {
          // Every second step swaps sides and gets the blue card.
          const flipped = index % 2 === 1;
          return (
            <div key={item.id} id={item.id} className="row middle-xs">
              <FadeIn className="col-xs-12 col-sm-6">
                <div className={`procedure__item ${flipped ? "procedure__item--blue" : ""}`}>
                  <h3 className="item__title">
                    <RevealText>{item.title}</RevealText>
                  </h3>
                  <p>{item.text}</p>
                </div>
              </FadeIn>
              <FadeIn className={`col-xs-12 col-sm-6 ${flipped ? "first-sm" : ""}`}>
                <Image
                  className="procedure__image"
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 800px) 90vw, 50vw"
                />
              </FadeIn>
            </div>
          );
        })}
      </div>
    </section>
  );
}
