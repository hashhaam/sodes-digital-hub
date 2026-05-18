import { createFileRoute } from "@tanstack/react-router";
import { HeroBanner } from "@/components/common/HeroBanner";
import { TwoColumnSection } from "@/components/common/TwoColumnSection";
import { CTASection } from "@/components/common/CTASection";
import { industries } from "@/data/industries";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Smart Oil & Digital Energy Solutions" },
      { name: "description", content: "Industrial monitoring for oil & gas, transportation, fuel depots, refineries, construction, industrial operations, and government across Canada." },
      { property: "og:title", content: "Industries | Smart Oil" },
      { property: "og:url", content: "/industries" },
    ],
    links: [{ rel: "canonical", href: "/industries" }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=2000&q=80"
        title="Industrial Monitoring Solutions for Multiple Industries"
        subtitle="Smart Oil & Digital Energy Solutions provides industrial IoT, AI monitoring systems, SaaS dashboards, and fuel monitoring solutions for oil, transportation, depot, refinery, construction, and industrial operations across Canada."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />
      {industries.map((ind, i) => (
        <TwoColumnSection
          key={ind.slug}
          number={ind.number}
          eyebrow={ind.eyebrow}
          title={ind.title}
          description={ind.description}
          features={ind.challenges}
          image={ind.image}
          imageAlt={ind.title}
          reverse={i % 2 === 1}
          ctaLabel="Book a Demo"
          ctaTo="/book-demo"
          background={i % 2 === 0 ? "white" : "soft"}
        />
      ))}
      <CTASection title="Looking for Industry-Specific Monitoring Solutions?" />
    </>
  );
}
