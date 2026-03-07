'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gray-900 border-t border-gray-800 pt-16 pb-8 text-gray-300 relative mt-20">

            {/* Newsletter / CTA Banner overlapping footer and main content */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-5xl">
                <div className="bg-blue-600 rounded-2xl shadow-xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold mb-2">Join our Newsletter</h3>
                        <p className="text-blue-100 text-sm sm:text-base">Get 10% off your first order and exclusive access to new products.</p>
                    </div>
                    <form className="w-full md:w-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 md:w-64 h-12 rounded-lg px-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                        <button
                            type="submit"
                            className="h-12 px-6 bg-gray-900 hover:bg-gray-800 rounded-lg font-medium transition-colors whitespace-nowrap"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 mb-12">

                    {/* Brand Col */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-block">
                            <span className="text-2xl font-bold tracking-tight text-white">
                                Bharat<span className="text-blue-500">Shop</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Premium electronics, smart home devices, and lifestyle accessories delivered instantly across India. Quality you can trust.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Youtube"><Youtube className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                            <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-lg">Customer Service</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/dashboard" className="hover:text-white transition-colors">My Account</Link></li>
                            <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
                            <li><Link href="/policies/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
                            <li><Link href="/policies/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
                            <li><Link href="/policies/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex gap-3">
                                <MapPin className="h-5 w-5 text-gray-500 shrink-0" />
                                <span>123 Tech Park, HSR Layout, Sector 4,<br />Bengaluru, Karnataka 560102</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-gray-500 shrink-0" />
                                <span>+91 1800-123-4567<br /><span className="text-gray-500 text-xs">(Mon-Sat, 9AM-6PM)</span></span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-gray-500 shrink-0" />
                                <span>support@bharatshop.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} BharatShop. All rights reserved.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs font-medium">UPI</span>
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs font-medium">Visa</span>
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs font-medium">MasterCard</span>
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs font-medium">RuPay</span>
                        <span className="px-2 py-1 bg-gray-800 rounded text-xs font-medium">COD</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
