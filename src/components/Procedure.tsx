import Image from "next/image";
import { procedure } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { Title } from "./Title";

export function Procedure() {
  return (
    <section id="procedure" className="c-procedure">
      <div className="container">
        <div className="row center-xs middle-xs">
          <Title className="col-xs-12 procedure__title">{procedure.title}</Title>
        </div>
        {procedure.items.map((item, index) => {
          // Every second step swaps sides and gets the blue card.
          const flipped = index % 2 === 1;
          return (
            <FadeIn key={item.id} id={item.id} className="row center-xs middle-xs procedure__wrapper">
              <div className="col-xs-12 col-sm-6">
                <div className={`procedure__item ${flipped ? "procedure__item--blue" : ""}`}>
                  <h3 className="item__title">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
              <div className={`col-xs-12 col-sm-6 ${flipped ? "first-sm" : ""}`}>
                <Image
                  className="procedure__image"
                  src={item.image}
                  alt={item.imageAlt}
                  width={1200}
                  height={900}
                  sizes="(max-width: 800px) 90vw, 50vw"
                />
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
