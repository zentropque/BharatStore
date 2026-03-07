'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { calculateDiscountPercentage, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const discount = calculateDiscountPercentage(product.price, product.compareAtPrice || 0);
    const isWishlisted = isInWishlist(product.id);

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        // Default to first variant options if they exist
        const defaultSelections: Record<string, string> = {};
        if (product.options && product.options.length > 0) {
            product.options.forEach(opt => {
                defaultSelections[opt.name] = opt.options[0];
            });
        }
        addToCart(product, 1, defaultSelections);
    };

    return (
        <Link href={`/product/${product.slug}`} className="group flex flex-col h-full bg-white rounded-xl border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-300 overflow-hidden">

            {/* Image Container with Badges */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {discount > 0 && (
                        <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                            {discount}% OFF
                        </span>
                    )}
                    {product.isNew && (
                        <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                            NEW
                        </span>
                    )}
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlistToggle}
                    className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors"
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                    <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-4">

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviewsCount})</span>
                </div>

                {/* Title */}
                <h3 className="font-medium text-gray-900 line-clamp-2 text-sm sm:text-base mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                </h3>

                {/* Price & Action */}
                <div className="mt-auto pt-4 flex items-end justify-between gap-2">
                    <div>
                        <div className="text-base sm:text-lg font-bold text-gray-900">
                            {formatPrice(product.price)}
                        </div>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <div className="text-xs sm:text-sm text-gray-500 line-through">
                                {formatPrice(product.compareAtPrice)}
                            </div>
                        )}
                    </div>

                    <Button
                        size="sm"
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className="shrink-0 h-9"
                        aria-label={`Add ${product.name} to cart`}
                    >
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                </div>
            </div>
        </Link>
    );
}
