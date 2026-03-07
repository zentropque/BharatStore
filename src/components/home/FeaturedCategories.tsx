import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/data/categories';

export function FeaturedCategories() {
    // Take top 4 or 6 categories
    const featured = categories.slice(0, 6);

    return (
        <section className="py-16 sm:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                        <p className="text-gray-500">Find exactly what you&apos;re looking for</p>
                    </div>
                    <Link href="/shop" className="hidden sm:block text-blue-600 font-medium hover:underline">
                        View All
                    </Link>
                </div>

                {/* CSS Grid for neat layout across devices */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {featured.map((category) => (
                        <Link
                            key={category.id}
                            href={`/shop?category=${category.slug}`}
                            className="group relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-video bg-gray-200"
                        >
                            <Image
                                src={category.image}
                                alt={category.name}
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 transition-transform duration-300 group-hover:-translate-y-2">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{category.name}</h3>
                                <span className="text-sm text-white/80 font-medium inline-flex items-center gap-1 group-hover:text-white">
                                    Shop Now <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link href="/shop" className="inline-block text-blue-600 font-medium px-6 py-3 border border-blue-600 rounded-lg w-full">
                        View All Categories
                    </Link>
                </div>
            </div>
        </section>
    );
}
