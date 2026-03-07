'use client';

import React from 'react';
import { useWishlist } from '@/context/WishlistContext';
import { ProductCard } from '@/components/product/ProductCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Product } from '@/types';

export default function WishlistPage() {
    const { items: wishlistItems, clearWishlist } = useWishlist();

    if (!wishlistItems || wishlistItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 lg:py-24 max-w-4xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <EmptyState
                        icon={Heart}
                        title="Your wishlist is empty"
                        description="Save items you love to your wishlist. Review them anytime and easily move them to your cart."
                        actionLabel="Discover Products"
                        actionHref="/shop"
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8 lg:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <Heart className="h-8 w-8 text-red-500 fill-red-500" /> My Wishlist
                        </h1>
                        <p className="text-gray-500 mt-2">{wishlistItems.length} items saved</p>
                    </div>

                    <Button variant="outline" onClick={clearWishlist} className="text-red-600 border-gray-300 hover:bg-red-50 hover:border-red-200">
                        Clear Wishlist
                    </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                    {wishlistItems.map((product: Product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}
