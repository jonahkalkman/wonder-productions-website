import { About } from "@/components/About";
import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Procedure } from "@/components/Procedure";
import { Projects } from "@/components/Projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Clients />
      <Procedure />
      <Projects />
      <Contact />
    </>
  );
}
