'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PackageSearch, Search, Truck, Package, CheckCircle2 } from 'lucide-react';

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState('');
    const [phoneOrEmail, setPhoneOrEmail] = useState('');
    const [trackingState, setTrackingState] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');

    const handleTrack = (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId || !phoneOrEmail) return;

        setTrackingState('loading');

        // Mock Tracking Call
        setTimeout(() => {
            if (orderId.includes('404')) {
                setTrackingState('error');
            } else {
                setTrackingState('found');
            }
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12 lg:py-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-10">
                    <PackageSearch className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
                    <p className="text-gray-500">Enter your order details below to see its current status.</p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 mb-8">
                    <form onSubmit={handleTrack} className="space-y-6 max-w-md mx-auto">
                        <div>
                            <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-1">
                                Order ID
                            </label>
                            <Input
                                id="orderId"
                                placeholder="e.g. 123456"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="phoneOrEmail" className="block text-sm font-medium text-gray-700 mb-1">
                                Email or Phone Number used
                            </label>
                            <Input
                                id="phoneOrEmail"
                                placeholder="name@example.com / 9876543210"
                                value={phoneOrEmail}
                                onChange={(e) => setPhoneOrEmail(e.target.value)}
                                required
                            />
                        </div>
                        <Button
                            type="submit"
                            className="w-full h-12 flex items-center justify-center gap-2 text-base shadow-sm"
                            isLoading={trackingState === 'loading'}
                        >
                            <Search className="h-5 w-5" /> Track Order
                        </Button>
                    </form>
                </div>

                {/* Tracking Result */}
                {trackingState === 'found' && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-8">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Order #{orderId}</h3>
                                <p className="text-sm text-gray-500 mt-1">Expected Delivery: <span className="font-semibold text-gray-900">Oct 24, 2024</span></p>
                            </div>
                            <span className="bg-blue-100 text-blue-800 text-sm font-bold px-3 py-1 rounded-full">In Transit</span>
                        </div>

                        {/* Tracking Timeline */}
                        <div className="relative pl-8 space-y-8 sm:space-y-10">
                            {/* Vertical line connecting steps */}
                            <div className="absolute left-11 top-2 bottom-2 w-0.5 bg-gray-200"></div>

                            <div className="relative flex items-start gap-4">
                                <div className="absolute -left-11 top-1 flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-white z-10 ring-4 ring-white">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Order Placed</h4>
                                    <p className="text-sm text-gray-500 mt-1">We have received your order.</p>
                                    <p className="text-xs text-gray-400 mt-1">Oct 20, 2024, 10:30 AM</p>
                                </div>
                            </div>

                            <div className="relative flex items-start gap-4">
                                <div className="absolute -left-11 top-1 flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500 text-white z-10 ring-4 ring-white">
                                    <Package className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Order Packed</h4>
                                    <p className="text-sm text-gray-500 mt-1">Your item has been packed and is ready to ship.</p>
                                    <p className="text-xs text-gray-400 mt-1">Oct 21, 2024, 09:15 AM</p>
                                </div>
                            </div>

                            <div className="relative flex items-start gap-4">
                                <div className="absolute -left-11 top-1 flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white z-10 ring-4 ring-white shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                                    <Truck className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-blue-600">Shipped</h4>
                                    <p className="text-sm text-gray-600 mt-1">Handed over to delivery partner (BlueDart).</p>
                                    <p className="text-xs text-gray-400 mt-1">Oct 21, 2024, 04:45 PM</p>

                                    <div className="mt-3 bg-gray-50 p-3 rounded border border-gray-100 text-sm">
                                        <span className="block text-gray-500 mb-1">Tracking Link:</span>
                                        <a href="#" className="font-medium text-blue-600 hover:underline">AWB123456789</a>
                                    </div>
                                </div>
                            </div>

                            <div className="relative flex items-start gap-4">
                                <div className="absolute -left-11 top-1 flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 text-gray-400 z-10 ring-4 ring-white">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <div className="opacity-50">
                                    <h4 className="font-bold text-gray-900">Out for Delivery</h4>
                                    <p className="text-sm text-gray-500 mt-1">Pending</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {trackingState === 'error' && (
                    <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-100 text-center animate-in fade-in">
                        <h3 className="font-bold mb-2">Order Not Found</h3>
                        <p className="text-sm text-red-600">We couldn't find an order matching these details. Please check the Order ID and Email/Phone Number and try again.</p>
                    </div>
                )}

            </div>
        </div>
    );
}
