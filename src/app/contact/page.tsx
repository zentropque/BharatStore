'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
                    <p className="text-lg text-gray-600">
                        Have a question, feedback, or need help with a recent order? We're here to help. Reach out to our customer support team.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 relative overflow-hidden">

                    {/* Left: Contact Info */}
                    <div className="lg:w-1/3">
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl shrink-0">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Email Us</h3>
                                    <p className="text-gray-500 text-sm mb-2">We typically reply within 24 hours.</p>
                                    <a href="mailto:support@bharatshop.in" className="text-blue-600 font-medium hover:underline">support@bharatshop.in</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl shrink-0">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Call Support</h3>
                                    <p className="text-gray-500 text-sm mb-2">Available Mon-Sat, 9AM-6PM (IST).</p>
                                    <a href="tel:+9118001234567" className="text-gray-900 font-bold hover:underline">1800 123 4567</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-purple-100 text-purple-600 p-3 rounded-xl shrink-0">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-1">Headquarters</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        BharatShop Innovations Pvt Ltd.<br />
                                        Outer Ring Road, Bellandur,<br />
                                        Bengaluru, Karnataka 560103<br />
                                        India
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-blue-600 rounded-2xl text-white shadow-lg">
                            <h3 className="font-bold text-xl mb-2">Need quick answers?</h3>
                            <p className="text-white/80 text-sm mb-4">Check out our Frequently Asked Questions to see if your query has already been answered.</p>
                            <a href="/faq" className="inline-block bg-white text-blue-600 font-semibold px-6 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                                Visit FAQ
                            </a>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6 sm:p-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>

                            {submitted ? (
                                <div className="text-center py-12 px-4 animate-in fade-in zoom-in duration-300">
                                    <div className="bg-emerald-100 text-emerald-600 h-16 w-16 flex items-center justify-center rounded-full mx-auto mb-4">
                                        <Send className="h-8 w-8 ml-1" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                    <p className="text-gray-500 max-w-sm mx-auto">
                                        We've received your message and will get back to you via email shortly. Thank you for contacting us.
                                    </p>
                                    <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-8">
                                        Send another message
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                            <Input id="name" required placeholder="Enter your full name" />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                            <Input id="email" type="email" required placeholder="Enter your email" />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                        <Input id="subject" placeholder="What is this regarding?" />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={5}
                                            placeholder="Please describe your issue or query in detail..."
                                            className="w-full rounded-md border border-gray-300 p-3 text-sm focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 resize-y"
                                        ></textarea>
                                    </div>

                                    <Button type="submit" className="w-full sm:w-auto px-8 h-12 text-base" isLoading={isSubmitting}>
                                        Submit Message
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
