import LandingHeader from "../components/layout/LandingHeader";
import LandingHero from "../components/layout/LandingHero";
import FeaturesSection from "../components/layout/FeaturesSection";
import GamesSection from "../components/layout/GamesSection";
import AboutSection from "../components/layout/AboutSection";
import LandingFooter from "../components/layout/LandingFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingHeader />

      <main>
        <LandingHero />
        <FeaturesSection />
        <GamesSection />
        <AboutSection />
      </main>

      <LandingFooter />
    </div>
  );
}
