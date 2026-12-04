import Hero from "@/components/home/Hero";
import PlatformSection from "@/components/home/PlatformSection";
import FeatureGrid from "@/components/home/FeatureGrid";
import ProductShowcase from "@/components/home/ProductShowcase";
import SystemRequirements from "@/components/home/SystemRequirements";
import Changelog from "@/components/home/Changelog";
import FAQPreview from "@/components/home/FAQPreview";
import DownloadSection from "@/components/home/DownloadSection";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ScreenshotGallery from "@/components/screenshots/ScreenshotGallery";
import { screenshots } from "@/lib/screenshots";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformSection />
      <FeatureGrid />
      <ProductShowcase />
      <section className="border-y border-white/[0.06] bg-[#080d16] py-20">
        <Container>
          <SectionHeading title="A closer look at Playit" description="Explore the player experience across your devices." />
          <ScreenshotGallery items={screenshots.slice(0, 3)} />
          <div className="mt-8 text-center"><Button href="/screenshots" variant="secondary">Explore all screenshots</Button></div>
        </Container>
      </section>
      <SystemRequirements />
      <Changelog />
      <FAQPreview />
      <DownloadSection />
    </>
  );
}
