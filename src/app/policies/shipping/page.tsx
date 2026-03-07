import React from 'react';
import Link from 'next/link';

export default function ShippingPolicyPage() {
    return (
        <div className="bg-white min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 max-w-3xl prose prose-blue prose-img:rounded-xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Shipping & Delivery Policy</h1>

                <p className="text-gray-600 mb-6">Last updated: October 20, 2024</p>

                <div className="space-y-8 text-gray-600 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. Delivery Coverage</h2>
                        <p>
                            BharatShop proudly delivers to over 19,000+ PIN codes across India. We partner with top-tier courier services including BlueDart, Delhivery, ExpressBees, and Shadowfax to ensure your order reaches you securely and promptly, no matter where you are located.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Shipping Costs</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Free Shipping:</strong> We offer free standard shipping on all prepaid and COD orders valued above ₹499.</li>
                            <li><strong>Standard Shipping Fee:</strong> For orders below ₹499, a nominal flat shipping fee of ₹40 is applied at checkout.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Delivery Timelines</h2>
                        <p>Our estimated delivery timelines are as follows:</p>
                        <div className="overflow-x-auto mt-4 mb-4">
                            <table className="min-w-full border-collapse border border-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-900">Region/City Tier</th>
                                        <th className="border border-gray-200 px-4 py-2 text-left font-semibold text-gray-900">Estimated Delivery Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-gray-200 px-4 py-2">Metro Cities (Bangalore, Mumbai, Delhi-NCR, Chennai, Kolkata)</td>
                                        <td className="border border-gray-200 px-4 py-2">2-4 Business Days</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-200 px-4 py-2">Tier 2 Cities</td>
                                        <td className="border border-gray-200 px-4 py-2">4-6 Business Days</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-200 px-4 py-2">Rest of India / Remote PIN codes</td>
                                        <td className="border border-gray-200 px-4 py-2">6-8 Business Days</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm italic text-gray-500">Note: Delivery times may be affected by public holidays, extreme weather conditions, or unforeseen logistical challenges.</p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. Order Tracking</h2>
                        <p>
                            Once your order is successfully placed and packed, it is handed over to our delivery partners. You will receive an SMS and an email containing a tracking link (AWB number).
                            You can also track your order directly from our <Link href="/track-order" className="text-blue-600 hover:underline">Track Order page</Link>.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Cash on Delivery (COD)</h2>
                        <p>
                            COD is available for a vast majority of PIN codes. When selecting COD, please ensure that you or an authorized person is present at the delivery address with the exact cash amount or ready to scan the UPI QR code provided by the delivery executive.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
