import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { Cloud, Smartphone, ShoppingCart, Database, Lightbulb, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Cloud,
    title: "SaaS & Cloud Infrastructure",
    subtitle: "Scalable Environments & Robust Backend Systems",
    description: "Architecting scalable software-as-a-service environments and robust backend systems designed for global growth. From multi-tenant architectures to high-availability cloud deployments, we build the foundation for modern digital products.",
    capabilities: [
      "Multi-tenant SaaS platform architecture",
      "Cloud infrastructure provisioning and management",
      "API design and microservices architecture",
      "Automated scaling and load balancing",
      "CI/CD pipelines and DevOps automation",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Engineering",
    subtitle: "High-Performance iOS & Android Applications",
    description: "Development of high-performance iOS and Android applications with a focus on seamless user experience and performance. We deliver native and cross-platform solutions that meet the highest standards of quality and reliability.",
    capabilities: [
      "Native iOS and Android development",
      "Cross-platform mobile solutions",
      "UI/UX design and prototyping",
      "App Store optimisation and deployment",
      "Performance monitoring and analytics",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Digital Commerce Systems",
    subtitle: "Proprietary Technologies & Integrated Retail Infrastructure",
    description: "Building proprietary technologies and integrated retail infrastructures for modern online commerce. We design and implement end-to-end commerce ecosystems that scale with your business and maximise conversion. We also operate our own direct-to-consumer sales channels, selling proprietary goods and curated products.",
    capabilities: [
      "Custom e-commerce platform development",
      "Payment gateway integration",
      "Inventory and order management systems",
      "Multi-channel sales integration",
      "Performance optimisation and scalability",
    ],
  },
  {
    icon: Database,
    title: "Data Operations",
    subtitle: "Managed Data Processing & Secure Hosting",
    description: "Managed data processing and secure hosting solutions, ensuring high availability and compliance for digital assets. Our infrastructure is built for reliability, security, and regulatory adherence across jurisdictions.",
    capabilities: [
      "Data pipeline design and ETL processes",
      "Database architecture and optimisation",
      "SSL/TLS and security hardening",
      "Monitoring, alerting, and disaster recovery",
      "GDPR and regulatory compliance",
    ],
  },
  {
    icon: Lightbulb,
    title: "IT Consultancy",
    subtitle: "Strategic Digital Transformation & Tech Audit",
    description: "We provide strategic guidance to organisations navigating digital transformation. Our consultancy services help you make informed technology decisions, optimise existing systems, and build roadmaps for sustainable growth.",
    capabilities: [
      "Technology stack evaluation and recommendation",
      "Digital transformation strategy",
      "Security and compliance auditing",
      "Infrastructure cost optimisation",
      "Technical due diligence and review",
    ],
  },
];

export default function Services() {
  return (
    <div>
      <SEO
        title="Services - Software Development & IT Consultancy | DEXALOR LTD"
        description="Custom software development, e-commerce systems, cloud hosting, and IT consultancy services from DEXALOR LTD in Belfast, Northern Ireland."
      />

      <section className="border-b border-border bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] opacity-50">Our Services</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl" data-testid="text-services-page-heading">
            What we deliver.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed opacity-60" data-testid="text-services-page-description">
            Four core service areas designed to cover the full spectrum of digital infrastructure and software engineering needs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        {services.map((service, index) => (
          <section
            key={service.title}
            className={`py-20 lg:py-24 ${index < services.length - 1 ? "border-b border-border" : ""}`}
            data-testid={`section-service-${index}`}
          >
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-md bg-primary/5 text-primary">
                  <service.icon className="h-7 w-7" />
                </div>
                <h2 className="mt-8 text-2xl font-bold tracking-tight sm:text-3xl" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-primary" data-testid={`text-service-subtitle-${index}`}>
                  {service.subtitle}
                </p>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground" data-testid={`text-service-description-${index}`}>
                  {service.description}
                </p>
              </div>
              <Card data-testid={`card-capabilities-${index}`}>
                <CardContent className="p-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Capabilities</h3>
                  <ul className="mt-6 space-y-4">
                    {service.capabilities.map((cap, capIndex) => (
                      <li key={capIndex} className="flex items-start gap-3" data-testid={`text-capability-${index}-${capIndex}`}>
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-sm">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl" data-testid="text-services-cta-heading">
            Let's discuss your project.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed opacity-80">
            Contact our team to explore how these services can be tailored to your specific requirements.
          </p>
          <div className="mt-8">
            <Link href="/contact">
              <Button size="lg" variant="secondary" data-testid="button-services-cta">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
