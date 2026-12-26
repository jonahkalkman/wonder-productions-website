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
        <FadeIn as="p" className="contact__intro">
          {contact.text}
        </FadeIn>
        <div className="row center-xs">
          <div className="contact__form">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
