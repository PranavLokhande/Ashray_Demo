import { Hero } from "@/components/Hero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { CategoryStrip } from "@/components/CategoryStrip";
import { DealOfTheDay } from "@/components/DealOfTheDay";
import { ProductGrid } from "@/components/ProductGrid";
import { BrandShowcase } from "@/components/BrandShowcase";
import { GiftSection } from "@/components/GiftSection";
import { StoreLocation } from "@/components/StoreLocation";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <CategoryStrip />
      <DealOfTheDay />
      <ProductGrid title="Trending Now" subtitle="What everyone's loving this week" items={products.slice(0, 4)} />
      <BrandShowcase />
      <ProductGrid title="Best Sellers" subtitle="Tried, tested & top-rated" items={products.slice(4, 8)} />
      <GiftSection />
      <StoreLocation />
    </>
  );
}
