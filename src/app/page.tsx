import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { CtaBanner } from "@/components/home/CtaBanner";
import { StatsBar } from "@/components/home/StatsBar";
import { CommunitySection } from "@/components/home/CommunitySection";
import { FeaturesSection } from "@/components/home/FeaturesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar variant="landing" />
      <Hero />
      <FeaturesSection />
      <StatsBar />
      <CommunitySection />
      <CtaBanner />
      <Footer />
    </main>
  );
}