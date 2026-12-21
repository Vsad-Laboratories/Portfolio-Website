import { ApproachSection } from "@/components/approach";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { WhoAmISection } from "@/components/whoami";
import { ContributionSection } from "@/components/signals";
import { SiteEffects } from "@/components/site-effects";
import { WorkSection } from "@/components/work";

export default function HomePage() {
  return (
    <SiteEffects>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:inline-flex focus:min-h-10 focus:items-center focus:rounded-[5px] focus:bg-[var(--paper)] focus:px-4 focus:text-sm focus:font-medium focus:text-[#06120d]"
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
