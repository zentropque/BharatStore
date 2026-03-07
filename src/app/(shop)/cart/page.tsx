'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Trash2, Minus, Plus, ShieldCheck, ArrowRight } from 'lucide-react';

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, cartTotal, itemCount } = useCart();
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [isApplying, setIsApplying] = useState(false);
    const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });

    const SHIPPING_THRESHOLD = 499;
    const SHIPPING_FEE = 40;

    const shipping = cartTotal >= SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : SHIPPING_FEE;
    const finalTotal = cartTotal + shipping - discount;

    const handleApplyCoupon = (e: React.FormEvent) => {
        e.preventDefault();
        if (!couponCode.trim()) return;

        setIsApplying(true);
        setCouponMessage({ type: '', text: '' });

        setTimeout(() => {
            // Mock simple coupon logic
            if (couponCode.toUpperCase() === 'WELCOME10') {
                const discountAmount = Math.floor(cartTotal * 0.1);
                setDiscount(Math.min(discountAmount, 500)); // Max ₹500 discount
                setCouponMessage({ type: 'success', text: 'Coupon applied successfully!' });
            } else if (couponCode.toUpperCase() === 'FLAT200' && cartTotal >= 1000) {
                setDiscount(200);
                setCouponMessage({ type: 'success', text: '₹200 discount applied!' });
            } else {
                setCouponMessage({ type: 'error', text: 'Invalid or expired coupon code.' });
                setDiscount(0);
            }
            setIsApplying(false);
        }, 600);
    };

    if (!items || items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 lg:py-24 max-w-4xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <EmptyState
                        icon={ShoppingCart}
                        title="Your cart is empty"
                        description="Looks like you haven't added anything to your cart yet. Explore our top products and find something you love."
                        actionLabel="Start Shopping"
                        actionHref="/shop"
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8 lg:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Shopping Cart <span className="text-gray-500 font-normal text-lg sm:text-2xl">({itemCount} items)</span></h1>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Cart Items */}
                    <div className="lg:w-2/3 flex flex-col gap-4">

                        {/* Free Shipping Progress Bar */}
                        {shipping > 0 && (
                            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
                                <p className="font-medium mb-2">
                                    Add items worth {formatPrice(SHIPPING_THRESHOLD - cartTotal)} more to get FREE SHIPPING!
                                </p>
                                <div className="w-full bg-blue-200 rounded-full h-2">
                                    <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                        style={{ width: `${Math.min((cartTotal / SHIPPING_THRESHOLD) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        )}

                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <ul className="divide-y divide-gray-100">
                                {items.map((item) => (
                                    <li key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
                                        {/* Image */}
                                        <Link href={`/product/${item.product.slug}`} className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-lg bg-gray-50 overflow-hidden shrink-0">
                                            <Image
                                                src={item.product.images[0]}
                                                alt={item.product.name}
                                                fill
                                                sizes="128px"
                                                className="object-cover"
                                            />
                                        </Link>

                                        {/* Details */}
                                        <div className="flex-1 flex flex-col">
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
                                                        <Link href={`/product/${item.product.slug}`}>{item.product.name}</Link>
                                                    </h3>

                                                    {/* Variants string */}
                                                    {item.variantSelections && Object.keys(item.variantSelections).length > 0 && (
                                                        <p className="mt-1 text-sm text-gray-500">
                                                            {Object.entries(item.variantSelections).map(([k, v]) => `${k}: ${v}`).join(', ')}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-lg font-bold text-gray-900">{formatPrice(item.product.price)}</p>
                                                    {item.product.compareAtPrice && item.product.compareAtPrice > item.product.price && (
                                                        <p className="text-sm text-gray-500 line-through">{formatPrice(item.product.compareAtPrice)}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mt-auto pt-4 flex items-center justify-between">
                                                {/* Quantity Controls */}
                                                <div className="flex items-center border border-gray-300 rounded-md h-9 w-28">
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <input
                                                        type="number"
                                                        readOnly
                                                        value={item.quantity}
                                                        className="flex-1 w-full text-center text-sm font-medium text-gray-900 focus:outline-none placeholder:text-gray-400"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors disabled:opacity-50"
                                                        disabled={item.quantity >= item.product.stockCount}
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>

                                                {/* Remove Action */}
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-sm font-medium text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" /> <span className="hidden sm:inline">Remove</span>
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Trust Footer below items */}
                        <div className="flex items-center gap-2 p-4 text-sm text-gray-600 bg-white rounded-xl shadow-sm border border-gray-100">
                            <ShieldCheck className="h-5 w-5 text-green-600" />
                            <span>Safe and secure payments. 100% Authentic products.</span>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 text-sm mb-6 border-b border-gray-100 pb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                                    <span className="font-medium text-gray-900">{formatPrice(cartTotal)}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping Estimate</span>
                                    <span className="font-medium text-gray-900">
                                        {shipping === 0 ? <span className="text-green-600">Free</span> : formatPrice(shipping)}
                                    </span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount</span>
                                        <span className="font-medium">-{formatPrice(discount)}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <span className="text-base font-bold text-gray-900">Total Amount</span>
                                    <p className="text-xs text-gray-500 mt-1">Inclusive of GST</p>
                                </div>
                                <span className="text-2xl font-bold text-gray-900">{formatPrice(finalTotal)}</span>
                            </div>

                            {/* Apply Coupon */}
                            <div className="mb-6">
                                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                                    <Input
                                        type="text"
                                        placeholder="Enter coupon code"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        className="uppercase h-10"
                                    />
                                    <Button type="submit" variant="outline" className="h-10 shrink-0" disabled={isApplying || !couponCode}>
                                        Apply
                                    </Button>
                                </form>
                                {couponMessage.text && (
                                    <p className={`text-xs mt-2 ${couponMessage.type === 'error' ? 'text-red-500' : 'text-green-600'}`}>
                                        {couponMessage.text}
                                    </p>
                                )}
                                {/* Available Coupons Hint (for demo) */}
                                <div className="mt-2 text-xs text-gray-500">
                                    <p>Hint: Try <span className="font-bold border border-dashed border-gray-400 px-1 rounded">WELCOME10</span> (10% off)</p>
                                </div>
                            </div>

                            <Link
                                href="/checkout"
                                className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 w-full bg-blue-600 hover:bg-blue-700 text-white h-14 text-base shadow-md group"
                            >
                                Proceed to Checkout
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
