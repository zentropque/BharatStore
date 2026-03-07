import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 max-w-md w-full relative overflow-hidden">

                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>

                <h1 className="text-9xl font-black text-gray-100 mb-4 relative z-0">
                    404
                </h1>

                <div className="relative z-10 -mt-16 mb-8">
                    <div className="h-20 w-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShoppingBag className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Page Not Found</h2>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        We couldn't find what you were looking for. The link may be broken or the page may have been removed.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Link
                        href="/"
                        className="inline-flex w-full items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 bg-gray-900 text-white hover:bg-gray-800 h-12 px-4 py-2"
                    >
                        Back to Homepage
                    </Link>
                    <Link
                        href="/shop"
                        className="inline-flex w-full items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 border border-gray-300 bg-transparent hover:bg-gray-100 h-12 px-4 py-2 text-gray-600"
                    >
                        Explore Products
                    </Link>
                </div>
            </div>
        </div>
    );
}
