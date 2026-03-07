'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
    images: string[];
    altName: string;
}

export function ProductGallery({ images, altName }: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextImage = () => {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevImage = () => {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    if (!images || images.length === 0) return null;

    return (
        <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-square sm:aspect-[4/3] md:aspect-square overflow-hidden rounded-2xl bg-gray-50 group">
                <Image
                    src={images[activeIndex]}
                    alt={`${altName} - Image ${activeIndex + 1}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-opacity duration-300"
                />

                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-gray-900 shadow-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-gray-900 shadow-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>

                        {/* Mobile Pagination Dots */}
                        <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2 md:hidden">
                            {images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveIndex(idx)}
                                    className={cn(
                                        "h-2 rounded-full transition-all",
                                        activeIndex === idx ? "w-4 bg-gray-900" : "w-2 bg-gray-400"
                                    )}
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Thumbnails (Desktop) */}
            {images.length > 1 && (
                <div className="hidden md:grid grid-cols-5 gap-4">
                    {images.map((image, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={cn(
                                "relative aspect-square overflow-hidden rounded-lg bg-gray-50 border-2 transition-colors",
                                activeIndex === idx ? "border-gray-900" : "border-transparent hover:border-gray-300"
                            )}
                        >
                            <Image
                                src={image}
                                alt={`${altName} thumbnail ${idx + 1}`}
                                fill
                                sizes="10vw"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
