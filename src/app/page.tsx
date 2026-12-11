import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Tr } from "@/components/lang-provider";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />

      <main className="flex-1">
        <Hero />

        <Section id="about" title={<Tr path="about.title" />}>
          <About />
        </Section>

        <Section id="projects" title={<Tr path="projects.title" />}>
          <Projects />
        </Section>

        <Section id="contact" title={<Tr path="contact.title" />}>
          <Contact />
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
