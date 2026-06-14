import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BestSellers } from "@/components/home/BestSellers";
import { Testimonials } from "@/components/home/Testimonials";
import { ShopCTA } from "@/components/home/ShopCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BestSellers />
      <Testimonials />
      <ShopCTA />
    </>
  );
}
