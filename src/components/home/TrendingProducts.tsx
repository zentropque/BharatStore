import React from 'react';
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/data/products';
import { ProductCard } from '@/components/product/ProductCard';

export function TrendingProducts() {
    const trendingProducts = getFeaturedProducts();

    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
                        <p className="text-gray-500">Our most popular products this week</p>
                    </div>
                    <Link href="/shop" className="hidden sm:block text-blue-600 font-medium hover:underline">
                        View All
                    </Link>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {trendingProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link href="/shop" className="inline-block text-blue-600 font-medium px-6 py-3 border border-blue-600 rounded-lg w-full">
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
}
