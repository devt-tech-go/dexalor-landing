import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { Building2, FileText, Shield, MapPin } from "lucide-react";

export default function Legal() {
  return (
    <div>
      <SEO
        title="Legal & Compliance - DEXALOR LTD | Company NI731991"
        description="Corporate registration, registered office address, and regulatory compliance information for DEXALOR LTD, registered in Northern Ireland."
      />

      <section className="border-b border-border bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] opacity-50">Trust & Transparency</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl" data-testid="text-legal-heading">
            Legal & Compliance.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed opacity-60" data-testid="text-legal-description">
            Full transparency on our corporate registration, registered office, and regulatory compliance.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card data-testid="card-company-info">
            <CardContent className="p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <Building2 className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-bold">Company Information</h2>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company Name</p>
                  <p className="mt-1 text-base font-medium" data-testid="text-company-name">DEXALOR LTD</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company Number</p>
                  <p className="mt-1 text-base font-medium" data-testid="text-company-number">NI731991</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Jurisdiction</p>
                  <p className="mt-1 text-base font-medium" data-testid="text-jurisdiction">Northern Ireland, United Kingdom</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-registered-office">
            <CardContent className="p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-bold">Registered Office</h2>
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Address</p>
                <address className="mt-1 not-italic leading-relaxed" data-testid="text-office-address">
                  <p className="text-base font-medium">Office 1276</p>
                  <p className="text-base font-medium">92 Castle Street</p>
                  <p className="text-base font-medium">Belfast, Northern Ireland</p>
                  <p className="text-base font-medium">United Kingdom, BT1 1HE</p>
                </address>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-compliance">
            <CardContent className="p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-bold">Compliance</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground" data-testid="text-compliance-description">
                DEXALOR LTD operates in full accordance with the laws and regulations of the United Kingdom and Northern Ireland. We are committed to maintaining the highest standards of corporate governance, data protection, and regulatory compliance.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3" data-testid="text-compliance-item-1">
                  <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm">Registered with Companies House (Northern Ireland)</span>
                </li>
                <li className="flex items-start gap-3" data-testid="text-compliance-item-2">
                  <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm">Compliance with UK GDPR and Data Protection Act 2018</span>
                </li>
                <li className="flex items-start gap-3" data-testid="text-compliance-item-3">
                  <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm">Adherence to UK anti-money laundering regulations</span>
                </li>
                <li className="flex items-start gap-3" data-testid="text-compliance-item-4">
                  <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm">Annual accounts filed with HMRC and Companies House</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card data-testid="card-legal-notices">
            <CardContent className="p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/5 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <h2 className="mt-6 text-xl font-bold">Legal Notices</h2>
              <div className="mt-4 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold">Intellectual Property</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid="text-ip-notice">
                    All content, trademarks, and intellectual property on this website are owned by DEXALOR LTD unless otherwise stated. Reproduction without prior written consent is prohibited.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Limitation of Liability</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid="text-liability-notice">
                    The information provided on this website is for general informational purposes only. DEXALOR LTD makes no warranties regarding the completeness or accuracy of any information on this site.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
