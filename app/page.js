import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandValues from "@/components/home/BrandValues";
import CampaignBanner from "@/components/home/CampaignBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <CollectionsGrid />
      <FeaturedProducts />
      <BrandValues />
      <CampaignBanner />
    </>
  );
}