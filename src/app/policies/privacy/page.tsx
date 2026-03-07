import React from 'react';

export default function PrivacyPolicyPage() {
    return (
        <div className="bg-white min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 max-w-3xl prose prose-blue prose-img:rounded-xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

                <p className="text-gray-600 mb-6">Last updated: October 20, 2024</p>

                <div className="space-y-8 text-gray-600 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">1. Introduction</h2>
                        <p>
                            BharatShop Innovations Pvt Ltd ("we", "our", "us") respects your privacy and is committed to protecting your personal data in compliance with the Information Technology Act, 2000 and applicable data protection regulations in India. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">2. The Data We Collect</h2>
                        <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                            <li><strong>Financial Data:</strong> We do NOT store full credit/debit card numbers. All transactions are securely processed via certified payment gateways (e.g., Razorpay, PayU).</li>
                            <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">3. How We Use Your Data</h2>
                        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., processing and delivering your order).</li>
                            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li>Where we need to comply with a legal or regulatory obligation.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">4. Data Security</h2>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-4">5. Contact Details</h2>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact our Grievance Officer at:<br /><br />
                            <strong>Email:</strong> privacy@bharatshop.in<br />
                            <strong>Address:</strong> Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
