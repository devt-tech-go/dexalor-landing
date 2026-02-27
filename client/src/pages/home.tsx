import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { ArrowRight, Cloud, Smartphone, ShoppingCart, Database, Globe, Lightbulb } from "lucide-react";

const expertise = [
  {
    icon: Cloud,
    title: "SaaS & Cloud Infrastructure",
    description: "Architecting scalable software-as-a-service environments and robust backend systems designed for global growth.",
  },
  {
    icon: Smartphone,
    title: "Mobile Engineering",
    description: "Development of high-performance iOS and Android applications with a focus on seamless user experience and performance.",
  },
  {
    icon: ShoppingCart,
    title: "Digital Commerce Systems",
    description: "Building proprietary technologies and integrated retail infrastructures for modern online commerce.",
  },
  {
    icon: Database,
    title: "Data Operations",
    description: "Managed data processing and secure hosting solutions, ensuring high availability and compliance for digital assets.",
  },
];

export default function Home() {
  return (
    <div>
      <SEO
        title="DEXALOR LTD - Engineering the Future of Digital Products | Belfast"
        description="DEXALOR LTD is a product-focused technology firm based in Belfast. We design, build, and operate high-performance SaaS platforms and mobile applications for the global digital economy."
      />
      <section className="relative flex min-h-[85vh] items-center justify-center bg-foreground text-background">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="relative mx-auto max-w-6xl px-6 py-32 text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] opacity-50" data-testid="text-hero-label">Technology & Growth Agency</p>
          <h1
            className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            data-testid="text-hero-headline"
          >
            Engineering the Future<br />of Digital Products
          </h1>
          <p
            className="mx-auto mt-8 max-w-2xl text-base leading-relaxed opacity-60 sm:text-lg"
            data-testid="text-hero-subheadline"
          >We design, build, and operate high-performance SaaS platforms, mobile applications, and proprietary e-commerce brands</p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link href="/services">
              <Button size="lg" data-testid="button-hero-capabilities">
                Our Capabilities
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/legal">
              <Button size="lg" variant="outline" className="border-background/20 text-background" data-testid="button-hero-corporate">
                Corporate Info
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary" data-testid="text-about-label">About Us</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" data-testid="text-about-heading">Technology & Growth Agency</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground" data-testid="text-about-description">
              DEXALOR LTD - Technology & Growth Agency operating at the intersection of engineering and commerce by focusing on three core pillars: building and scaling complex cloud-based SaaS ecosystems, developing high-performance mobile applications for global iOS and Android markets, and operating our own portfolio of direct-to-consumer e-commerce retail brands. We don't just develop technology — we own and scale the businesses behind it.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <Card data-testid="card-focus-1">
              <CardContent className="p-6">
                <Globe className="h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-semibold">Web Platforms</p>
                <p className="mt-1 text-xs text-muted-foreground">Scalable web apps and SaaS products</p>
              </CardContent>
            </Card>
            <Card data-testid="card-focus-2">
              <CardContent className="p-6">
                <Smartphone className="h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-semibold">Mobile Apps</p>
                <p className="mt-1 text-xs text-muted-foreground">iOS and Android development</p>
              </CardContent>
            </Card>
            <Card data-testid="card-focus-3">
              <CardContent className="p-6">
                <ShoppingCart className="h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-semibold">E-commerce</p>
                <p className="mt-1 text-xs text-muted-foreground">Digital retail and online commerce</p>
              </CardContent>
            </Card>
            <Card data-testid="card-focus-4">
              <CardContent className="p-6">
                <Lightbulb className="h-6 w-6 text-primary" />
                <p className="mt-3 text-sm font-semibold">Consulting</p>
                <p className="mt-1 text-xs text-muted-foreground">Strategy and digital transformation</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary" data-testid="text-expertise-label">What We Do</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" data-testid="text-expertise-heading">
              Our core expertise.
            </h2>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item, index) => (
              <div key={item.title} data-testid={`card-expertise-preview-${index}`}>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-base font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-capabilities">
                View All Capabilities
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
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed opacity-80" data-testid="text-cta-description">We are always open to discussing new ventures, strategic partnerships, and innovative opportunities in the tech and commerce space.</p>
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
