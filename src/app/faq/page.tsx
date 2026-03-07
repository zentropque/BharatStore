'use client';

import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';

const faqs = [
    {
        category: "Shipping & Delivery",
        items: [
            {
                q: "How long does delivery take?",
                a: "Typically, delivery takes 3-5 business days for metro cities, and 5-7 business days for rest of India. We partner with BlueDart, Delhivery, and XpressBees for fastest routing."
            },
            {
                q: "Do you offer Cash on Delivery (COD)?",
                a: "Yes, we offer Cash on Delivery across 19,000+ PIN codes in India. Please note that exact change may be required depending on the courier partner."
            },
            {
                q: "Is there a shipping fee?",
                a: "Shipping is absolutely free for all orders above ₹499. For orders below ₹499, a nominal flat shipping fee of ₹40 is applied."
            }
        ]
    },
    {
        category: "Returns & Refunds",
        items: [
            {
                q: "What is your return policy?",
                a: "We have a 7-day hassle-free return policy. If you receive a damaged, defective, or incorrect product, you can initiate a return within 7 days of delivery through your Dashboard."
            },
            {
                q: "How long do refunds take?",
                a: "Once the returning item reaches our warehouse and is verified, refunds to original payment methods take 3-5 business days. For COD orders, a payout link will be sent to your email to claim the refund to your bank account."
            }
        ]
    },
    {
        category: "Products & Warranty",
        items: [
            {
                q: "Are your products genuine?",
                a: "100% genuine. We source directly from authorized manufacturers globally and eliminate middlemen to ensure authenticity and low prices."
            },
            {
                q: "Do products come with a warranty?",
                a: "Most electronic products come with a standard 1-year brand warranty. The exact warranty period is mentioned on the product page. Keep your digital invoice handy for warranty claims."
            }
        ]
    }
];

export default function FAQPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [openItems, setOpenItems] = useState<Record<string, boolean>>({ "0-0": true });

    const toggleItem = (id: string) => {
        setOpenItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    // Filter logic
    const filteredFaqs = faqs.map(category => {
        const filteredItems = category.items.filter(item =>
            item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.a.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return { ...category, items: filteredItems };
    }).filter(category => category.items.length > 0);

    return (
        <div className="bg-gray-50 min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl">

                <div className="text-center mb-12">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Find answers to common questions about our products, shipping, returns, and more.
                    </p>

                    <div className="relative max-w-lg mx-auto">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <Input
                            type="text"
                            placeholder="Search for answers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-11 h-12 md:text-base border-gray-300 shadow-sm rounded-xl"
                        />
                    </div>
                </div>

                <div className="space-y-12">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((category, catIdx) => (
                            <div key={catIdx}>
                                <h2 className="text-xl font-bold text-gray-900 mb-4 pl-2 border-l-4 border-blue-600">
                                    {category.category}
                                </h2>
                                <div className="space-y-3">
                                    {category.items.map((item, itemIdx) => {
                                        const id = `${catIdx}-${itemIdx}`;
                                        const isOpen = openItems[id] || (searchQuery.length > 0); // Always open if searching

                                        return (
                                            <div
                                                key={itemIdx}
                                                className="bg-white border text-left border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors"
                                            >
                                                <button
                                                    className="w-full px-6 py-4 flex justify-between items-center bg-white"
                                                    onClick={() => toggleItem(id)}
                                                >
                                                    <span className="font-semibold text-gray-900 pr-8">{item.q}</span>
                                                    <ChevronDown className={`h-5 w-5 text-gray-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                                                </button>

                                                <div
                                                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] mb-4 opacity-100' : 'max-h-0 opacity-0'}`}
                                                >
                                                    <p className="text-gray-600 leading-relaxed text-sm text-left">
                                                        {item.a}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                            <p className="text-gray-500">No matching questions found for "{searchQuery}".</p>
                            <button
                                onClick={() => setSearchQuery('')}
                                className="mt-4 text-blue-600 font-medium hover:underline"
                            >
                                Clear search
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-16 bg-blue-600 rounded-2xl p-8 text-center text-white">
                    <h2 className="text-2xl font-bold mb-2">Still have questions?</h2>
                    <p className="text-white/80 mb-6">If you cannot find answer to your question in our FAQ, you can always contact us.</p>
                    <a href="/contact" className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-center">
                        Contact Support
                    </a>
                </div>

            </div>
        </div>
    );
}
