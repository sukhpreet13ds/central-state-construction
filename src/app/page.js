import HeroSection from "../components/HeroSection";
import UniqueSection from "../components/UniqueSection";
import MapSection from "../components/MapSection";
import BuiltNextSection from "../components/BuiltNextSection";
import CloserLookSection from "../components/CloserLookSection";
import CommunitiesSection from "../components/CommunitiesSection";
import ExperienceSection from "../components/ExperienceSection";
import AwardsSection from "../components/AwardsSection";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <UniqueSection />
      <MapSection />
      <BuiltNextSection />
      <CloserLookSection />
      <CommunitiesSection />
      <ExperienceSection />
      <AwardsSection />
      <ContactSection />
    </main>
  );
}
