import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function Hero() {
    return (
        <div className="relative bg-gray-900 overflow-hidden">
            {/* Background Image / Gradient */}
            <div className="absolute inset-0 z-0 opacity-40">
                <Image
                    src="https://images.unsplash.com/photo-1550009158-9fd373285ed5?auto=format&fit=crop&q=80&w=2000"
                    alt="Premium Electronics Background"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
                <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold tracking-wide uppercase mb-6 backdrop-blur-sm">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                        New Arrivals
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-[1.1]">
                        Next-Gen Tech For Your <span className="text-blue-500">Lifestyle.</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
                        Discover premium smart home devices, audio gear, and lifestyle accessories designed to elevate your everyday experience.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/shop"
                            className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 h-14 px-8 text-lg bg-blue-600 hover:bg-blue-700 text-white border-0 w-full sm:w-auto"
                        >
                            Shop Now
                        </Link>
                        <Link
                            href="/shop?category=smart-home"
                            className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 h-14 px-8 text-lg border border-white bg-transparent hover:bg-white text-white hover:text-gray-900 w-full sm:w-auto backdrop-blur-sm"
                        >
                            Explore Smart Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
