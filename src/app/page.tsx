import { AskSection } from "@/components/ask";
import { CapabilitiesSection } from "@/components/capabilities";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { LabSection } from "@/components/lab";
import { MethodSection } from "@/components/method";
import { SiteEffects } from "@/components/site-effects";
import { WorkSection } from "@/components/work";

export default function HomePage() {
  return (
    <SiteEffects>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-[var(--ember)] focus:px-5 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <LabSection />
        <WorkSection />
        <CapabilitiesSection />
        <MethodSection />
        <AskSection />
      </main>
      <Footer />
    </SiteEffects>
  );
}
