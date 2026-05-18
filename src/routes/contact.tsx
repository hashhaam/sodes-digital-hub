import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  MapPin, Mail, Phone, Clock, CheckCircle2,
  Cpu, Brain, Layers, ShieldCheck, Cloud, LifeBuoy,
} from "lucide-react";
import { HeroBanner } from "@/components/common/HeroBanner";
import { CTASection } from "@/components/common/CTASection";
import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { IconCard } from "@/components/common/IconCard";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Smart Oil & Digital Energy Solutions" },
      { name: "description", content: "Speak with our team about smart monitoring, SaaS dashboards, fuel theft detection, integrations, and operational support. Calgary, Canada." },
      { property: "og:title", content: "Contact | Smart Oil" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  fullName: z.string().min(2, "Required").max(100),
  company: z.string().min(2, "Required").max(120),
  email: z.string().email().max(160),
  phone: z.string().min(7).max(30),
  industry: z.string().min(1, "Required"),
  service: z.string().min(1, "Required"),
  message: z.string().max(1000).optional(),
});
type FormValues = z.infer<typeof schema>;

const industries = ["Oil & Gas", "Transportation", "Fuel Depots", "Refineries", "Construction", "Industrial Operations", "Government", "Other"];
const services = ["Smart Monitoring System", "SaaS Dashboard", "Fuel Theft Detection", "Custom Integration", "Maintenance & Support"];

function ContactInfo() {
  const items = [
    { I: MapPin, k: "Location", v: "Unit 59, 3016 5th Ave NE, Calgary, AB, T2A 6K4" },
    { I: Mail, k: "Email", v: "info@sodestech.com" },
    { I: Phone, k: "Phone", v: "+1 587-850-5509" },
    { I: Clock, k: "Business Hours", v: "Monday – Friday, 9:00 AM – 5:00 PM" },
  ];
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <div key={it.k} className="flex items-start gap-4 rounded-xl border border-neutral-border bg-white p-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
            <it.I className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-neutral-muted">{it.k}</div>
            <div className="text-brand-navy font-semibold">{it.v}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = form;

  const onSubmit = (_data: FormValues) => {
    toast.success("Request received", {
      description: "Our team will contact you shortly.",
    });
    setSubmitted(true);
    reset();
  };

  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=80"
        title="Contact Smart Oil & Digital Energy Solutions"
        subtitle="Get in touch with our team for industrial monitoring solutions, fuel management systems, SaaS dashboard consultations, AI-powered monitoring systems, and operational support services."
        primary={{ label: "Book a Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />

      {/* Contact Info */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <motion.img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80"
            alt="Industrial support center"
            loading="lazy"
            className="w-full h-[480px] object-cover rounded-2xl shadow-xl"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <div>
            <SectionEyebrow>Get In Touch</SectionEyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Speak With Our Team</h2>
            <p className="mt-5 text-lg text-neutral-text">
              Whether you're planning your first monitoring deployment or scaling across multiple sites,
              our team can help you design the right system.
            </p>
            <ul className="mt-5 space-y-2 text-neutral-text">
              {["Smart monitoring systems", "SaaS dashboard solutions", "Fuel theft detection", "Custom integration", "Maintenance & support"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-blue" />{t}</li>
              ))}
            </ul>
            <div className="mt-8">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Request Info</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Request Information or Book a Consultation</h2>
            <p className="mt-4 text-lg text-neutral-muted">
              Complete the form below and our team will contact you to discuss your operational requirements and monitoring needs.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 rounded-2xl bg-white border border-neutral-border p-10 text-center shadow-sm"
            >
              <div className="mx-auto h-14 w-14 rounded-full bg-brand-blue/10 text-brand-blue inline-flex items-center justify-center">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-2xl font-bold">Thank You</h3>
              <p className="mt-3 text-neutral-text">
                Thank you for contacting Smart Oil &amp; Digital Energy Solutions. Our team will review your inquiry and contact you shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-xl bg-gradient-blue px-5 py-2.5 text-sm font-semibold text-white"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-10 rounded-2xl bg-white border border-neutral-border p-6 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {[
                { name: "fullName" as const, label: "Full Name *" },
                { name: "company" as const, label: "Company Name *" },
                { name: "email" as const, label: "Email Address *", type: "email" },
                { name: "phone" as const, label: "Phone Number *", type: "tel" },
              ].map((f) => (
                <div key={f.name}>
                  <Label htmlFor={f.name}>{f.label}</Label>
                  <Input id={f.name} type={f.type ?? "text"} {...register(f.name)} className="mt-1.5 h-11" />
                  {errors[f.name] && <p className="mt-1 text-xs text-destructive">{errors[f.name]?.message as string}</p>}
                </div>
              ))}

              <div>
                <Label>Industry Type *</Label>
                <Select onValueChange={(v) => setValue("industry", v, { shouldValidate: true })} value={watch("industry")}>
                  <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select industry" /></SelectTrigger>
                  <SelectContent>
                    {industries.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>
                {errors.industry && <p className="mt-1 text-xs text-destructive">{errors.industry.message}</p>}
              </div>

              <div>
                <Label>Service Interested In *</Label>
                <Select onValueChange={(v) => setValue("service", v, { shouldValidate: true })} value={watch("service")}>
                  <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select service" /></SelectTrigger>
                  <SelectContent>
                    {services.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>
                {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service.message}</p>}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={5} {...register("message")} className="mt-1.5" />
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="group inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Why */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Why Connect</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Why Businesses Connect With Us</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Cpu, title: "Industrial IoT Monitoring Expertise", description: "Real industrial deployments, not generic IoT." },
              { icon: Brain, title: "AI-Powered Fuel Monitoring", description: "Algorithms tuned to fuel and energy patterns." },
              { icon: Layers, title: "Customized Monitoring Solutions", description: "Tailored hardware and software per site." },
              { icon: ShieldCheck, title: "Canadian-Based Support Team", description: "Calgary headquartered, supporting all of Canada." },
              { icon: Cloud, title: "Scalable SaaS Infrastructure", description: "From single sites to nationwide rollouts." },
              { icon: LifeBuoy, title: "Ongoing Technical Assistance", description: "Maintenance, updates, and customer success." },
            ].map((c, i) => <IconCard key={c.title} {...c} index={i} />)}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Our Location</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Our Location</h2>
            <p className="mt-4 text-neutral-muted">
              Smart Oil &amp; Digital Energy Solutions is based in Calgary, Alberta, serving industrial and energy sector clients across Canada.
            </p>
          </div>
          <div className="mt-10 rounded-2xl overflow-hidden border border-neutral-border shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=3016+5th+Ave+NE,+Calgary,+AB,+T2A+6K4&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              title="Smart Oil Calgary office"
            />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
