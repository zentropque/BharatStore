'use client';

import React, { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { VariantSelector } from '@/components/product/VariantSelector';
import { Button } from '@/components/ui/Button';
import { Heart, Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClientProductActionsProps {
    product: Product;
}

export function ClientProductActions({ product }: ClientProductActionsProps) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    // Initialize default variants
    const initialVariants: Record<string, string> = {};
    if (product.options && product.options.length > 0) {
        product.options.forEach(opt => {
            initialVariants[opt.name] = opt.options[0];
        });
    }

    const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(initialVariants);
    const [quantity, setQuantity] = useState(1);
    const [isAdding, setIsAdding] = useState(false);
    const [justAdded, setJustAdded] = useState(false);

    const isWishlisted = isInWishlist(product.id);

    const handleVariantSelect = (variantName: string, option: string) => {
        setSelectedVariants(prev => ({
            ...prev,
            [variantName]: option
        }));
    };

    const handleWishlistToggle = () => {
        if (isWishlisted) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    const increaseQuantity = () => {
        if (quantity < product.stockCount) {
            setQuantity(q => q + 1);
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(q => q - 1);
        }
    };

    const handleAddToCart = () => {
        setIsAdding(true);
        // Simulate real network request delay for UX feel
        setTimeout(() => {
            addToCart(product, quantity, selectedVariants);
            setIsAdding(false);
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 2000);
        }, 400);
    };

    return (
        <>
            {/* Variants */}
            {product.options && product.options.length > 0 && (
                <div className="mb-8">
                    <VariantSelector
                        variants={product.options}
                        selectedVariants={selectedVariants}
                        onSelect={handleVariantSelect}
                    />
                </div>
            )}

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">

                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-300 rounded-md h-12 w-full sm:w-32">
                    <button
                        type="button"
                        onClick={decreaseQuantity}
                        className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                        disabled={quantity <= 1}
                    >
                        <Minus className="h-4 w-4" />
                    </button>

                    <input
                        type="number"
                        readOnly
                        value={quantity}
                        className="flex-1 w-full text-center font-medium text-gray-900 focus:outline-none placeholder:text-gray-400"
                    />

                    <button
                        type="button"
                        onClick={increaseQuantity}
                        className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                        disabled={quantity >= product.stockCount}
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>

                {/* Add to Cart Button */}
                <Button
                    className={cn(
                        "flex-1 h-12 text-base font-semibold transition-all",
                        justAdded ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-600 hover:bg-blue-700"
                    )}
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAdding}
                >
                    {isAdding ? 'Adding...' : justAdded ? 'Added to Cart!' : 'Add to Cart'}
                </Button>

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlistToggle}
                    className="flex items-center justify-center h-12 w-12 sm:w-14 rounded-md border border-gray-300 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors"
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                    <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
            </div>

            {/* Mobile Sticky Add to Cart */}
            <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40 sm:hidden">
                <Button
                    className={cn(
                        "w-full h-12 text-base font-semibold shadow-md",
                        justAdded ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-600 hover:bg-blue-700"
                    )}
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAdding}
                >
                    {isAdding ? 'Adding...' : justAdded ? 'Added to Cart!' : 'Add to Cart'}
                </Button>
            </div>
        </>
    );
}
