import { contact } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { FadeIn } from "./FadeIn";
import { Title } from "./Title";

export function Contact() {
  return (
    <section id="contact" className="c-contact section section--framed">
      <div className="section__frame">
        <Title className="contact__title" sand>
          {contact.title}
        </Title>
        <FadeIn as="p" className="contact__intro" delay={120}>
          {contact.text}
        </FadeIn>
        <div className="row center-xs">
          <FadeIn className="contact__form" delay={200}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
