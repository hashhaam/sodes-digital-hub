import { createFileRoute } from "@tanstack/react-router";
import { HeroBanner } from "@/components/common/HeroBanner";
import { TwoColumnSection } from "@/components/common/TwoColumnSection";
import { CTASection } from "@/components/common/CTASection";
import { solutions } from "@/data/solutions";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Industrial IoT & Smart Energy Monitoring | Smart Oil" },
      { name: "description", content: "Smart monitoring systems, SaaS dashboards, AI fuel theft detection, custom integrations, and ongoing support for industrial operations across Canada." },
      { property: "og:title", content: "Solutions | Smart Oil" },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=2000&q=80"
        title="Industrial IoT & Smart Energy Monitoring Solutions"
        subtitle="Advanced fuel monitoring systems, AI-powered alerts, cloud dashboards, and digital energy solutions designed for industrial operations across Canada."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />
      {solutions.slice(0, 5).map((sol, i) => (
        <TwoColumnSection
          key={sol.slug}
          number={sol.number}
          eyebrow={sol.eyebrow}
          title={sol.title}
          description={sol.description}
          features={sol.features}
          image={sol.image}
          imageAlt={sol.title}
          reverse={i % 2 === 1}
          ctaLabel="Book a Demo"
          ctaTo="/book-demo"
          background={i % 2 === 0 ? "white" : "soft"}
        />
      ))}
      <CTASection title="Ready to Modernize Your Operations?" />
    </>
  );
}
