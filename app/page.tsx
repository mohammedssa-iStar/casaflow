import Hero from "@/components/home/Hero";
import FilterStripSection from "@/components/home/FilterStripSection";
import FeaturedListings from "@/components/home/FeaturedListings";
import TrustSignals from "@/components/home/TrustSignals";
import CommunityShowcase from "@/components/home/CommunityShowcase";
import AffiliateBanner from "@/components/home/AffiliateBanner";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Hero />
      <TrustSignals />
      <FilterStripSection />
      <FeaturedListings />
      <CommunityShowcase />
      <AffiliateBanner />
    </div>
  );
}
