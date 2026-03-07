import React from 'react';
import { notFound } from 'next/navigation';
import { getProductBySlug, getFeaturedProducts } from '@/lib/data/products';
import { getReviewsByProductId } from '@/lib/data/reviews';
import { ProductGallery } from '@/components/product/ProductGallery';
import { VariantSelector } from '@/components/product/VariantSelector';
import { ReviewCard } from '@/components/product/ReviewCard';
import { ProductCard } from '@/components/product/ProductCard';
import { formatPrice, calculateDiscountPercentage } from '@/lib/utils';
import { Heart, Truck, ShieldCheck, MapPin, Star } from 'lucide-react';
import { ClientProductActions } from './ClientProductActions';

import { Metadata } from 'next';

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) return { title: 'Product Not Found' };

    return {
        title: product.name,
        description: product.description.substring(0, 160),
        openGraph: {
            title: product.name,
            description: product.description.substring(0, 160),
            images: [{ url: product.images[0] }],
        }
    };
}

// Type definition missing in Next.js 14 occasionally, safe workaround
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const reviews = getReviewsByProductId(product.id);
    const relatedProducts = getFeaturedProducts(4).filter(p => p.id !== product.id).slice(0, 4);
    const productDiscount = calculateDiscountPercentage(product.price, product.compareAtPrice || 0);

    // JSON-LD Schema for rich results
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        image: product.images,
        description: product.description,
        sku: product.sku,
        brand: {
            '@type': 'Brand',
            name: 'BharatShop'
        },
        offers: {
            '@type': 'Offer',
            url: `https://bharatshop.in/product/${product.slug}`,
            priceCurrency: 'INR',
            price: product.price,
            itemCondition: 'https://schema.org/NewCondition',
            availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            seller: {
                '@type': 'Organization',
                name: 'BharatShop'
            }
        },
        aggregateRating: product.reviewsCount > 0 ? {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewsCount
        } : undefined,
    };

    return (
        <div className="min-h-screen bg-white pb-24 lg:pb-0">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">

                    {/* Left Column: Gallery */}
                    <div className="lg:w-1/2">
                        <div className="sticky top-24">
                            <ProductGallery images={product.images} altName={product.name} />
                        </div>
                    </div>

                    {/* Right Column: Details */}
                    <div className="lg:w-1/2">
                        {/* Badges */}
                        <div className="flex items-center gap-2 mb-4">
                            {productDiscount > 0 && (
                                <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-sm">
                                    {productDiscount}% OFF
                                </span>
                            )}
                            {product.isNew && (
                                <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-sm">
                                    NEW ARRIVAL
                                </span>
                            )}
                            {product.isTrending && (
                                <span className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-sm">
                                    TRENDING
                                </span>
                            )}
                        </div>

                        {/* Title & Rating */}
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                            <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold text-gray-900">{product.rating}</span>
                                <span className="text-gray-500">({product.reviewsCount} Reviews)</span>
                            </div>
                            <span className="text-gray-300">|</span>
                            <span className="text-sm text-gray-500">SKU: {product.sku}</span>
                        </div>

                        {/* Price */}
                        <div className="mb-6">
                            <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-bold text-gray-900">
                                    {formatPrice(product.price)}
                                </span>
                                {product.compareAtPrice && product.compareAtPrice > product.price && (
                                    <span className="text-lg text-gray-500 line-through">
                                        {formatPrice(product.compareAtPrice)}
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-green-600 mt-1 font-medium">Inclusive of all taxes</p>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed mb-8">
                            {product.description}
                        </p>

                        {/* Interactive Region (Client Component) for Add to Cart & Variants */}
                        <ClientProductActions product={product} />

                        {/* Trust Indicators */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 py-6 border-y border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-50 p-2 rounded-full text-blue-600">
                                    <Truck className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-900">Free Express Delivery</p>
                                    <p className="text-xs text-gray-500">Orders above ₹499</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-emerald-50 p-2 rounded-full text-emerald-600">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-900">Cash on Delivery</p>
                                    <p className="text-xs text-gray-500">Available across India</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-purple-50 p-2 rounded-full text-purple-600">
                                    <ShieldCheck className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-900">1 Year Warranty</p>
                                    <p className="text-xs text-gray-500">100% genuine product</p>
                                </div>
                            </div>
                        </div>

                        {/* Features List */}
                        {product.features && product.features.length > 0 && (
                            <div className="mt-8">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Key Features</h3>
                                <ul className="space-y-2">
                                    {product.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                                            <span className="mt-1 text-blue-500 flex-shrink-0">•</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-20 pt-16 border-t border-gray-200">
                    <div className="flex flex-col md:flex-row gap-12">
                        <div className="md:w-1/3">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Reviews</h2>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
                                        />
                                    ))}
                                </div>
                                <span className="font-bold text-lg">{product.rating} out of 5</span>
                            </div>
                            <p className="text-gray-500 mb-8">Based on {product.reviewsCount} reviews</p>

                            <div className="space-y-3">
                                {/* Visualizer bars mock */}
                                {[5, 4, 3, 2, 1].map((star) => (
                                    <div key={star} className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-blue-600 w-12 hover:underline cursor-pointer">{star} star</span>
                                        <div className="h-2 flex-grow bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-yellow-400"
                                                style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 5 : 2}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm text-gray-500 w-8 text-right">
                                            {Math.round(product.reviewsCount * (star === 5 ? 0.7 : star === 4 ? 0.2 : star === 3 ? 0.05 : 0.02))}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="md:w-2/3">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Reviews</h3>
                            {reviews.length > 0 ? (
                                <div>
                                    {reviews.map(review => (
                                        <ReviewCard key={review.id} review={review} />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500">No reviews yet for this product.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-20 pt-16 border-t border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h2>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                            {relatedProducts.map(related => (
                                <ProductCard key={related.id} product={related} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// Ensure the page can be dynamically regenerated if needed, but App router handles static generation automatically.
// For dynamic paths we could use generateStaticParams
