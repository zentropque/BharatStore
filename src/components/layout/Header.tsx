'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, Search, User, Heart, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';

export function Header() {
    const { itemCount } = useCart();
    const { itemCount: wishlistCount } = useWishlist();
    const { isAuthenticated } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop All', href: '/shop' },
        { name: 'Smart Home', href: '/shop?category=smart-home' },
        { name: 'Audio', href: '/shop?category=audio-wearables' },
    ];

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-white shadow-sm">
            {/* Top Bar for Trust/Offers */}
            <div className="bg-gray-900 px-4 py-2 flex justify-center items-center text-xs font-medium text-white sm:text-sm">
                <p className="text-center">Free Delivery across India on all orders above ₹499 | COD Available</p>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">

                    {/* Mobile Menu Button */}
                    <div className="flex items-center lg:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
                            aria-label="Open menu"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Logo */}
                    <div className="flex lg:flex-1">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight text-gray-900">
                                Bharat<span className="text-blue-600">Shop</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex lg:gap-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* User Actions */}
                    <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">

                        {/* Search Toggle */}
                        <button
                            className="p-2 text-gray-600 hover:text-gray-900"
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            aria-label="Search"
                        >
                            <Search className="h-5 w-5" />
                        </button>

                        {/* User Account */}
                        <Link
                            href={isAuthenticated ? "/dashboard" : "/login"}
                            className="hidden sm:block p-2 text-gray-600 hover:text-gray-900"
                            aria-label="Account"
                        >
                            <User className="h-5 w-5" />
                        </Link>

                        {/* Wishlist */}
                        <Link href="/wishlist" className="hidden sm:block p-2 text-gray-600 hover:text-gray-900 relative">
                            <Heart className="h-5 w-5" />
                            {wishlistCount > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>

                        {/* Cart Header */}
                        <Link href="/cart" className="group flex items-center p-2">
                            <div className="relative">
                                <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-gray-900 transition-colors" />
                                {itemCount > 0 && (
                                    <span className="absolute -top-1 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-[11px] font-bold text-white ring-2 ring-white">
                                        {itemCount}
                                    </span>
                                )}
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Search Bar (Expandable) */}
                {isSearchOpen && (
                    <div className="py-4 border-t animate-in slide-in-from-top-4 fade-in duration-200">
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                type="text"
                                placeholder="Search for products, brands and more..."
                                className="w-full h-12 rounded-md border border-gray-300 pl-12 pr-4 text-sm focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                                autoFocus
                            />
                            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile Menu Sidebar */}
            {isMobileMenuOpen && (
                <div className="relative z-50 lg:hidden">
                    <div className="fixed inset-0 bg-black/25 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white p-6 shadow-xl transition-all">
                        <div className="flex items-center justify-between pb-6">
                            <span className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                                Bharat<span className="text-blue-600">Shop</span>
                            </span>
                            <button
                                type="button"
                                className="-m-2 p-2 text-gray-400 hover:text-gray-600"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="border-t py-6">
                            <nav className="flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="text-base font-medium text-gray-900 hover:text-blue-600"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>
                        </div>

                        <div className="border-t py-6">
                            <div className="flex flex-col gap-4">
                                <Link
                                    href={isAuthenticated ? "/dashboard" : "/login"}
                                    className="flex items-center gap-2 text-base font-medium text-gray-900 hover:text-blue-600"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <User className="h-5 w-5" />
                                    {isAuthenticated ? "My Account" : "Sign In / Register"}
                                </Link>
                                <Link
                                    href="/wishlist"
                                    className="flex items-center gap-2 text-base font-medium text-gray-900 hover:text-blue-600"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <div className="relative">
                                        <Heart className="h-5 w-5" />
                                        {wishlistCount > 0 && (
                                            <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-blue-600 text-[8px] font-bold text-white">
                                                {wishlistCount}
                                            </span>
                                        )}
                                    </div>
                                    My Wishlist
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
