import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/Contact";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SeasonsLandscapers" },
      { name: "description", content: "Reserve a private consultation with a founding partner. By appointment only." },
      { property: "og:title", content: "Begin — SeasonsLandscapers" },
      { property: "og:description", content: "Tell us about your land. A partner will respond within 48 hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Begin"
        title="Tell us about"
        emphasis="your land."
        intro="A founding partner reads every inquiry personally. We respond within forty-eight hours."
      />
      <Contact />
    </>
  );
}
