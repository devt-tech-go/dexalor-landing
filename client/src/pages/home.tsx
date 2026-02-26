import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { ArrowRight, Code, ShoppingCart, Database, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Software Development",
    description: "Custom web applications and domestic software solutions tailored to your business requirements.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Systems",
    description: "End-to-end retail tech and platform integration for modern online commerce.",
  },
  {
    icon: Database,
    title: "Data & Hosting",
    description: "Secure data processing and scalable cloud hosting infrastructure.",
  },
  {
    icon: Lightbulb,
    title: "IT Consultancy",
    description: "Strategic digital transformation and comprehensive technology audits.",
  },
];

export default function Home() {
  return (
    <div>
      <SEO
        title="DEXALOR LTD - Digital Infrastructure & Software Engineering | Belfast"
        description="DEXALOR LTD provides scalable web services, e-commerce ecosystems, and strategic IT consultancy for the modern digital economy. Based in Belfast, Northern Ireland."
      />

      <section className="relative flex min-h-[85vh] items-center justify-center bg-foreground text-background">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
        <div className="relative mx-auto max-w-6xl px-6 py-32 text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] opacity-50" data-testid="text-hero-label">
            Digital Infrastructure & Engineering
          </p>
          <h1
            className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            data-testid="text-hero-headline"
          >
            Digital Infrastructure &<br />Software Engineering.
          </h1>
          <p
            className="mx-auto mt-8 max-w-2xl text-base leading-relaxed opacity-60 sm:text-lg"
            data-testid="text-hero-subheadline"
          >
            DEXALOR LTD provides scalable web services, e-commerce ecosystems, and strategic IT consultancy for the modern digital economy.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link href="/services">
              <Button size="lg" data-testid="button-hero-services">
                Our Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-background/20 text-background" data-testid="button-hero-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary" data-testid="text-about-label">About Us</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" data-testid="text-about-heading">
              Engineering solutions from Belfast.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground" data-testid="text-about-description">
              DEXALOR LTD is a software engineering and digital infrastructure company registered in Northern Ireland, with our office located at 92 Castle Street, Belfast. We deliver scalable technology solutions that power modern businesses across the digital economy.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground" data-testid="text-about-description-2">
              From custom software development to comprehensive e-commerce ecosystems, our team combines technical expertise with strategic insight to transform how organisations operate and grow.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <Card data-testid="card-stat-1">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-primary">NI</p>
                <p className="mt-2 text-sm text-muted-foreground">Registered in Northern Ireland</p>
              </CardContent>
            </Card>
            <Card data-testid="card-stat-2">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-foreground">4</p>
                <p className="mt-2 text-sm text-muted-foreground">Core service areas</p>
              </CardContent>
            </Card>
            <Card data-testid="card-stat-3">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-foreground">BT1</p>
                <p className="mt-2 text-sm text-muted-foreground">Belfast city centre</p>
              </CardContent>
            </Card>
            <Card data-testid="card-stat-4">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-foreground">UK</p>
                <p className="mt-2 text-sm text-muted-foreground">UK/NI regulatory compliance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary" data-testid="text-services-label">What We Do</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" data-testid="text-services-heading">
              Our core capabilities.
            </h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <div key={service.title} data-testid={`card-service-preview-${index}`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-base font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl" data-testid="text-cta-heading">
            Ready to build your digital future?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed opacity-80" data-testid="text-cta-description">
            Get in touch with our team to discuss how DEXALOR LTD can support your technology goals.
          </p>
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" variant="secondary" data-testid="button-cta-contact">
                Get In Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
