import React from 'react';
import Link from 'next/link';

export default function ReturnsPolicyPage() {
    return (
        <div className="bg-white min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 max-w-3xl prose prose-blue prose-img:rounded-xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Returns & Refund Policy</h1>

                <p className="text-gray-600 mb-6">Last updated: October 20, 2024</p>

                <div className="space-y-8 text-gray-600 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. 7-Day Hassle-Free Returns</h2>
                        <p>
                            At BharatShop, customer satisfaction is our priority. We offer a simple 7-day return policy. If you receive a product that is damaged, defective, or incorrect, you can initiate a return request within 7 days from the date of delivery.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. Conditions for Return</h2>
                        <p>To be eligible for a return, the following conditions must be met:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>The product must be unused, unwashed, and in its original condition.</li>
                            <li>The item must be in the original packaging, including any accessories, manuals, and freebies provided.</li>
                            <li>Original tags and protective films must remain intact.</li>
                            <li>A valid proof of purchase (invoice or order confirmation) must be provided.</li>
                        </ul>
                        <p className="mt-4 text-red-600 italic">
                            Please note: Unboxing videos are highly recommended as they speed up the claim process for damaged or missing items.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Non-Returnable Items</h2>
                        <p>For hygiene and safety reasons, the following items cannot be returned unless they arrive physically damaged or defective:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>In-ear headphones and earbuds (if the seal is broken).</li>
                            <li>Personal grooming appliances (trimmers, epilators).</li>
                            <li>Screen protectors and cases that have been applied or used.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. Refund Process</h2>
                        <p>
                            Once your return is approved and the item is picked up, it is transported back to our quality check center.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li><strong>Prepaid Orders:</strong> Refund will be credited to the original payment source (Credit/Debit Card, UPI, Net Banking) within 3-5 business days after quality check approval.</li>
                            <li><strong>COD Orders:</strong> A secure payout link from our payment gateway partner (e.g., Razorpay/Cashfree) will be sent to your registered email and SMS. You can enter your UPI ID or Bank Account details there to receive an instant refund within 24-48 hours.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Cancellations</h2>
                        <p>
                            You can cancel your order before it moves to the "Shipped" status. Once an order is shipped, it cannot be canceled. If you no longer want the product, you may refuse delivery at the doorstep, and a refund (for prepaid orders) will be initiated once the RTO (Return to Origin) takes place.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
