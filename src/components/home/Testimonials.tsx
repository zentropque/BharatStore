import React from 'react';
import { Star } from 'lucide-react';

export function Testimonials() {
    const testimonials = [
        {
            id: 1,
            name: "Rahul Sharma",
            role: "Verified Buyer",
            text: "The delivery was incredibly fast to Bangalore. The smartwatch quality exceeded my expectations. Definite value for money.",
            rating: 5
        },
        {
            id: 2,
            name: "Priya Desai",
            role: "Verified Buyer",
            text: "I was skeptical about buying electronics from a new site, but their support team is fantastic and the product is genuine.",
            rating: 5
        },
        {
            id: 3,
            name: "Amit Patel",
            role: "Verified Buyer",
            text: "Cash on delivery made it easy to trust them. The ANC earbuds are exactly as described. Very happy with the purchase.",
            rating: 4
        }
    ];

    return (
        <section className="py-16 sm:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Loved by Customers</h2>
                    <p className="text-gray-500 text-sm sm:text-base">
                        Don&apos;t just take our word for it. Here&apos;s what our customers have to say about their experience with BharatShop.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                    {testimonials.map((testimonial) => (
                        <div key={testimonial.id} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 sm:h-5 sm:w-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-100 text-gray-200'}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-700 italic flex-grow mb-6 text-sm sm:text-base leading-relaxed">
                                &quot;{testimonial.text}&quot;
                            </p>
                            <div>
                                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                <p className="text-xs sm:text-sm text-green-600 font-medium">✓ {testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
