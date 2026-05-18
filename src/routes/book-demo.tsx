import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  CheckCircle2, CalendarIcon, Activity, BellRing, LayoutDashboard,
  BarChart3, Plug, Eye,
} from "lucide-react";
import { HeroBanner } from "@/components/common/HeroBanner";
import { CTASection } from "@/components/common/CTASection";
import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { IconCard } from "@/components/common/IconCard";
import { GradientButton, OutlineButton } from "@/components/common/Buttons";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

export const Route = createFileRoute("/book-demo")({
  head: () => ({
    meta: [
      { title: "Book a Demo | Smart Oil & Digital Energy Solutions" },
      { name: "description", content: "Schedule a personalized demo of Smart Oil's industrial IoT monitoring, AI alerts, fuel theft detection, and SaaS dashboard platform." },
      { property: "og:title", content: "Book a Demo | Smart Oil" },
      { property: "og:url", content: "/book-demo" },
    ],
    links: [{ rel: "canonical", href: "/book-demo" }],
  }),
  component: BookDemoPage,
});

const schema = z.object({
  fullName: z.string().min(2).max(100),
  company: z.string().min(2).max(120),
  jobTitle: z.string().max(120).optional(),
  email: z.string().email().max(160),
  phone: z.string().min(7).max(30),
  industry: z.string().min(1, "Required"),
  companySize: z.string().min(1, "Required"),
  service: z.string().min(1, "Required"),
  preferredDate: z.date().optional(),
  contactMethod: z.enum(["Phone", "Email", "Virtual Meeting"]),
  message: z.string().max(1000).optional(),
});
type FormValues = z.infer<typeof schema>;

const industries = ["Oil & Gas", "Transportation", "Fuel Depots", "Refineries", "Construction", "Industrial Operations", "Government", "Other"];
const sizes = ["1-10", "11-50", "51-200", "201-1000", "1000+"];
const services = ["Smart Monitoring System", "SaaS Dashboard", "Fuel Theft Detection", "Custom Integration", "Maintenance & Support"];

function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { contactMethod: "Email" },
  });
  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = form;
  const preferredDate = watch("preferredDate");
  const contactMethod = watch("contactMethod");

  const onSubmit = (_data: FormValues) => {
    toast.success("Demo request received", { description: "Our team will contact you shortly." });
    setSubmitted(true);
    reset({ contactMethod: "Email" });
  };

  return (
    <>
      <HeroBanner
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80"
        title="Book a Demo With Smart Oil & Digital Energy Solutions"
        subtitle="Schedule a consultation with our team to explore industrial IoT monitoring systems, AI-powered alerts, fuel theft detection, SaaS dashboards, and operational visibility solutions for your business."
        primary={{ label: "Request Demo", to: "/book-demo" }}
        secondary={{ label: "Contact Our Team", to: "/contact" }}
      />

      {/* Demo intro */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <motion.img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80"
            alt="SaaS dashboard demo"
            loading="lazy"
            className="w-full h-[480px] object-cover rounded-2xl shadow-xl"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <div>
            <SectionEyebrow>Platform Demonstration</SectionEyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">See How Smart Oil Works in Real Time</h2>
            <p className="mt-5 text-lg text-neutral-text">
              Our demo is a live walkthrough of the Smart Oil platform tailored to your operations.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                "Smart monitoring systems",
                "SaaS dashboard functionality",
                "AI-powered alerts",
                "Fuel theft detection",
                "Reporting & analytics",
                "Integration capabilities",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-neutral-text">
                  <CheckCircle2 className="h-5 w-5 text-brand-blue" />{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <GradientButton to="/book-demo">Submit Demo Request</GradientButton>
              <OutlineButton to="/contact">Contact Our Team</OutlineButton>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="demo-form" className="bg-neutral-soft scroll-mt-24">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>Request Your Demo</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Request Your Demo</h2>
            <p className="mt-4 text-lg text-neutral-muted">
              Complete the form below and our team will contact you to schedule a personalized platform demonstration.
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
                Thank you for requesting a demo. Our team will contact you shortly to confirm your consultation.
              </p>
              <button onClick={() => setSubmitted(false)} className="mt-6 rounded-xl bg-gradient-blue px-5 py-2.5 text-sm font-semibold text-white">
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-10 rounded-2xl bg-white border border-neutral-border p-6 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div><Label>Full Name *</Label><Input className="mt-1.5 h-11" {...register("fullName")} />{errors.fullName && <p className="mt-1 text-xs text-destructive">{errors.fullName.message}</p>}</div>
              <div><Label>Company Name *</Label><Input className="mt-1.5 h-11" {...register("company")} />{errors.company && <p className="mt-1 text-xs text-destructive">{errors.company.message}</p>}</div>
              <div><Label>Job Title</Label><Input className="mt-1.5 h-11" {...register("jobTitle")} /></div>
              <div><Label>Email Address *</Label><Input type="email" className="mt-1.5 h-11" {...register("email")} />{errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}</div>
              <div><Label>Phone Number *</Label><Input type="tel" className="mt-1.5 h-11" {...register("phone")} />{errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}</div>

              <div>
                <Label>Industry Type *</Label>
                <Select onValueChange={(v) => setValue("industry", v, { shouldValidate: true })} value={watch("industry")}>
                  <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select industry" /></SelectTrigger>
                  <SelectContent>{industries.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                </Select>
                {errors.industry && <p className="mt-1 text-xs text-destructive">{errors.industry.message}</p>}
              </div>

              <div>
                <Label>Company Size</Label>
                <Select onValueChange={(v) => setValue("companySize", v, { shouldValidate: true })} value={watch("companySize")}>
                  <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select size" /></SelectTrigger>
                  <SelectContent>{sizes.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                </Select>
                {errors.companySize && <p className="mt-1 text-xs text-destructive">{errors.companySize.message}</p>}
              </div>

              <div>
                <Label>Service Interested In *</Label>
                <Select onValueChange={(v) => setValue("service", v, { shouldValidate: true })} value={watch("service")}>
                  <SelectTrigger className="mt-1.5 h-11"><SelectValue placeholder="Select service" /></SelectTrigger>
                  <SelectContent>{services.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                </Select>
                {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service.message}</p>}
              </div>

              <div>
                <Label>Preferred Demo Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn("mt-1.5 h-11 w-full justify-start text-left font-normal", !preferredDate && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {preferredDate ? format(preferredDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={preferredDate}
                      onSelect={(d) => setValue("preferredDate", d as Date)}
                      disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="md:col-span-2">
                <Label>Preferred Contact Method</Label>
                <RadioGroup
                  className="mt-2 flex flex-wrap gap-5"
                  value={contactMethod}
                  onValueChange={(v) => setValue("contactMethod", v as FormValues["contactMethod"])}
                >
                  {(["Phone", "Email", "Virtual Meeting"] as const).map((m) => (
                    <div key={m} className="flex items-center gap-2">
                      <RadioGroupItem value={m} id={`m-${m}`} />
                      <Label htmlFor={`m-${m}`} className="text-sm font-normal">{m}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="md:col-span-2"><Label>Message</Label><Textarea rows={5} className="mt-1.5" {...register("message")} /></div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Book My Demo
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* What you'll learn */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center"><SectionEyebrow>The Demo</SectionEyebrow></div>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">What You'll Learn During the Demo</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Activity, title: "Real-Time Monitoring Overview", description: "How sensors stream live data into the platform." },
              { icon: BellRing, title: "AI Alert System Demonstration", description: "See anomaly detection and notifications fire live." },
              { icon: LayoutDashboard, title: "SaaS Dashboard Walkthrough", description: "Tour every module of the cloud platform." },
              { icon: BarChart3, title: "Reporting & Analytics Features", description: "Custom reports and trend analytics." },
              { icon: Plug, title: "Integration Possibilities", description: "How we integrate with your existing stack." },
              { icon: Eye, title: "Operational Visibility Solutions", description: "Visibility across every asset and site." },
            ].map((c, i) => <IconCard key={c.title} {...c} index={i} />)}
          </div>
        </div>
      </section>

      <section className="bg-neutral-soft">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionEyebrow>Why Demo</SectionEyebrow>
            <h2 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-bold">Why Businesses Request a Demo</h2>
            <p className="mt-5 text-lg text-neutral-text">
              A live demonstration lets your team see exactly how Smart Oil fits your operations
              before any commitment — no theory, just real workflows on real data.
            </p>
            <p className="mt-4 text-lg text-neutral-text">
              We also use the session to deliver customized recommendations based on your industry,
              site count, and current monitoring stack.
            </p>
            <div className="mt-8">
              <GradientButton to="/contact">Contact Our Team</GradientButton>
            </div>
          </div>
          <motion.img
            src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=80"
            alt="Consultation meeting"
            loading="lazy"
            className="w-full h-[420px] object-cover rounded-2xl shadow-xl"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </section>

      <CTASection
        title="Ready to Explore Smart Monitoring Solutions?"
        primaryLabel="Book a Demo"
        secondaryLabel="Explore Solutions"
        secondaryTo="/solutions"
      />
    </>
  );
}
