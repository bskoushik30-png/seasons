import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — SeasonsLandscapers" },
      { name: "description", content: "A 22-person atelier of landscape architects, horticulturists, masons and arborists. Twelve commissions a year." },
      { property: "og:title", content: "The Studio — SeasonsLandscapers" },
      { property: "og:description", content: "Patience is our first material." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The studio"
        title="Patience is our"
        emphasis="first material."
        intro="A dedicated landscaping studio designing slowly, building precisely, and tending what we plant."
      />
      <About />
      <Team />
      <Testimonials />
    </>
  );
}
