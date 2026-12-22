import { ApproachSection } from "@/components/approach";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { WhoAmISection } from "@/components/whoami";
import { ContributionSection } from "@/components/signals";
import { SiteChrome } from "@/components/site-chrome";
import { SiteEffects } from "@/components/site-effects";
import { WorkSection } from "@/components/work";

export default function HomePage() {
  return (
    <SiteEffects>
      <SiteChrome />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-[var(--text-primary)] focus:px-5 focus:text-sm focus:font-semibold focus:text-[var(--bg-deep)] focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <WhoAmISection />
        <WorkSection />
        <ContributionSection />
        <ApproachSection />
      </main>
      <Footer />
    </SiteEffects>
  );
}
