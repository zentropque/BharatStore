import { Hero } from '@/components/home/Hero';
import { TrustBar } from '@/components/home/TrustBar';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { TrendingProducts } from '@/components/home/TrendingProducts';
import { Testimonials } from '@/components/home/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedCategories />
      <TrendingProducts />
      <Testimonials />
    </>
  );
}
