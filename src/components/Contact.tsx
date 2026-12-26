import { contact } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { FadeIn } from "./FadeIn";
import { Title } from "./Title";

export function Contact() {
  return (
    <section id="contact" className="c-contact">
      <div className="contact__inner">
        <div className="row center-xs">
          <Title className="col-xs-12" sand>
            {contact.title}
          </Title>
          <FadeIn as="p">{contact.text}</FadeIn>
        </div>
        <div className="row center-xs">
          <FadeIn className="contact__form">
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
