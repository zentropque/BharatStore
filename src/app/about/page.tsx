import React from 'react';
import Image from 'next/image';
import { Target, Users, ShieldCheck, Zap } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen pb-16">
            {/* Hero Section */}
            <div className="relative h-[40vh] sm:h-[50vh] w-full bg-gray-900 overflow-hidden flex items-center justify-center">
                <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80"
                    alt="Team collaborating"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">About BharatShop</h1>
                    <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                        Bringing the world's best tech and lifestyle products directly to your doorstep in India, with unmatched quality and service.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-5xl">
                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Founded in 2024, BharatShop started with a simple vision: to eliminate the middleman and provide Indian consumers with premium electronics and lifestyle products at fair prices.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We realized that the traditional retail model was inflating prices significantly. By partnering directly with top global manufacturers and building an efficient dropshipping infrastructure optimized for India, we've bypassed traditional retail markup to bring you identical quality at a fraction of the cost.
                        </p>
                    </div>
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Office meeting"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Mission & Values */}
                <div className="text-center mb-16">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">What Drives Us</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">Our core principles ensure we deliver the best experience to our customers every single day.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center flex flex-col items-center">
                        <div className="bg-blue-100 p-4 rounded-full mb-4 text-blue-600">
                            <Target className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Quality First</h3>
                        <p className="text-sm text-gray-600">Every product undergoes rigorous testing before it ever reaches our store.</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center flex flex-col items-center">
                        <div className="bg-emerald-100 p-4 rounded-full mb-4 text-emerald-600">
                            <Zap className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Delivery</h3>
                        <p className="text-sm text-gray-600">Optimized logistics network ensuring rapid delivery across all Indian pin codes.</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center flex flex-col items-center">
                        <div className="bg-purple-100 p-4 rounded-full mb-4 text-purple-600">
                            <ShieldCheck className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Trust & Transparency</h3>
                        <p className="text-sm text-gray-600">100% genuine products with clear pricing, COD options, and easy returns.</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center flex flex-col items-center">
                        <div className="bg-orange-100 p-4 rounded-full mb-4 text-orange-600">
                            <Users className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Customer Centric</h3>
                        <p className="text-sm text-gray-600">We exist for our customers. Support is an email or call away, 7 days a week.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
