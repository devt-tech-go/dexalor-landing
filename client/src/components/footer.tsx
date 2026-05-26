import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="text-lg font-semibold tracking-tight">
              DEXALOR<span className="text-primary"> LTD</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed opacity-60" data-testid="text-footer-description">Technology & Growth Agency.</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Navigation</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/">
                  <span className="text-sm opacity-60 transition-opacity" data-testid="link-footer-home">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="text-sm opacity-60 transition-opacity" data-testid="link-footer-services">Capabilities</span>
                </Link>
              </li>
              <li>
                <Link href="/legal">
                  <span className="text-sm opacity-60 transition-opacity" data-testid="link-footer-legal">Legal & Compliance</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-sm opacity-60 transition-opacity" data-testid="link-footer-contact">Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Expertise</h4>
            <ul className="mt-4 space-y-3">
              <li><span className="text-sm opacity-60" data-testid="text-footer-expertise-1">SaaS & Cloud Infrastructure</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-expertise-2">Mobile Engineering</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-expertise-3">Digital Commerce Systems</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-expertise-4">Data Operations</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-expertise-5">IT Consultancy</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider opacity-80">Corporate</h4>
            <ul className="mt-4 space-y-3">
              <li><span className="text-sm font-medium opacity-80" data-testid="text-footer-company-name">DEXALOR LTD</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-company-number">Company No. NI731991</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-address">Office 1276, 92 Castle Street, Belfast, Northern Ireland, BT1 1HE</span></li>
              <li><span className="text-sm opacity-60" data-testid="text-footer-phone">+44 7440 981097</span></li>
              <li>
                <a href="https://www.privacypolicies.com/live/3392fa7b-fa5b-4e0e-a8cc-f03f82028c72" target="_blank" rel="noopener noreferrer" className="text-sm opacity-60 transition-opacity" data-testid="link-footer-privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="https://www.termsfeed.com/live/ab5a1e6c-ab4c-4078-8156-5d2930f106d9" target="_blank" rel="noopener noreferrer" className="text-sm opacity-60 transition-opacity" data-testid="link-footer-terms">Terms & Conditions</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-background/10 pt-8">
          <p className="text-center text-xs opacity-40" data-testid="text-footer-copyright">
            &copy; {new Date().getFullYear()} DEXALOR LTD. All rights reserved. Registered in Northern Ireland.
          </p>
        </div>
      </div>
    </footer>
  );
}
