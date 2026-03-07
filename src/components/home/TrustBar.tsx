import React from 'react';
import { Truck, ShieldCheck, CreditCard, RotateCcw } from 'lucide-react';

export function TrustBar() {
    const features = [
        {
            icon: <Truck className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />,
            title: 'Free Shipping',
            description: 'On orders above ₹499'
        },
        {
            icon: <CreditCard className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />,
            title: 'Cash on Delivery',
            description: 'Pay when you receive'
        },
        {
            icon: <RotateCcw className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />,
            title: 'Easy Returns',
            description: '7-day hassle-free return'
        },
        {
            icon: <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />,
            title: '1 Year Warranty',
            description: 'On all electronics'
        }
    ];

    return (
        <div className="bg-white border-b py-8 sm:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center">
                            <div className="mb-3 p-3 bg-blue-50 rounded-full">
                                {feature.icon}
                            </div>
                            <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
                                {feature.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-500">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
