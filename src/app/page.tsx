import { ApproachSection } from "@/components/approach";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { SignalsSection } from "@/components/signals";
import { SiteEffects } from "@/components/site-effects";
import { WorkSection } from "@/components/work";

export default function HomePage() {
  return (
    <SiteEffects>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:inline-flex focus:min-h-10 focus:items-center focus:rounded-full focus:bg-[var(--bone)] focus:px-5 focus:text-sm focus:font-medium focus:text-[#050608]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <WorkSection />
        <SignalsSection />
        <ApproachSection />
      </main>
      <Footer />
    </SiteEffects>
  );
}
