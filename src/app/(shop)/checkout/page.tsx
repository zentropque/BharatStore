'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatPrice } from '@/lib/utils';
import { MapPin, CreditCard, Banknote, ShieldCheck, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

type CheckoutStep = 'address' | 'payment' | 'review' | 'success';

export default function CheckoutPage() {
    const router = useRouter();
    const { items, cartTotal, itemCount, clearCart } = useCart();
    const { user } = useAuth();

    const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
    const [selectedAddressId, setSelectedAddressId] = useState(user?.addresses[0]?.id || '');
    const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('cod');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showNewAddressForm, setShowNewAddressForm] = useState(false);

    const SHIPPING_FEE = cartTotal >= 499 ? 0 : 40;
    const finalTotal = cartTotal + SHIPPING_FEE;

    // Render dummy addresses from user
    const addresses = user?.addresses || [
        {
            id: 'addr-dummy',
            fullName: 'Rahul Sharma',
            addressLine1: 'Flat 402, Sunshine Apartments',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560043',
            phone: '+91 9876543210'
        }
    ];

    if (!items || items.length === 0 && currentStep !== 'success') {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <Link
                    href="/shop"
                    className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 bg-gray-900 text-white hover:bg-gray-800 h-12 px-4 py-2"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const handleNextStep = (next: CheckoutStep) => {
        setCurrentStep(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePlaceOrder = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            clearCart();
            setCurrentStep('success');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 2000);
    };

    if (currentStep === 'success') {
        return (
            <div className="bg-gray-50 min-h-screen py-16 lg:py-24">
                <div className="container mx-auto px-4 max-w-2xl text-center">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 flex flex-col items-center">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                            Thank you for shopping with BharatShop. Your order #{Math.floor(Math.random() * 1000000).toString().padStart(6, '0')} has been confirmed.
                            {paymentMethod === 'cod' && " You can pay with cash or UPI upon delivery."}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                            <Button onClick={() => router.push('/dashboard')} variant="outline" className="w-full sm:w-auto">
                                View Order
                            </Button>
                            <Button onClick={() => router.push('/')} className="w-full sm:w-auto">
                                Continue Shopping
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8 lg:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

                {/* Progress Bar */}
                <div className="mb-10 px-4 sm:px-0">
                    <ol className="flex items-center w-full max-w-3xl mx-auto">
                        <li className={`flex w-full items-center text-sm font-medium after:content-[''] after:w-full after:h-1 after:border-b after:border-4 inline-block ${currentStep === 'address' ? 'text-blue-600 after:border-gray-200' : 'text-emerald-600 after:border-emerald-600'}`}>
                            <span className={`flex items-center justify-center w-8 h-8 ${currentStep === 'address' ? 'bg-blue-100' : 'bg-emerald-100'} rounded-full lg:h-10 lg:w-10 shrink-0`}>
                                {currentStep !== 'address' ? <CheckCircle2 className="w-5 h-5" /> : "1"}
                            </span>
                            <span className="ml-2 hidden sm:inline">Address</span>
                        </li>
                        <li className={`flex w-full items-center text-sm font-medium after:content-[''] after:w-full after:h-1 after:border-b after:border-4 inline-block ${currentStep === 'payment' ? 'text-blue-600 after:border-gray-200' : currentStep === 'review' ? 'text-emerald-600 after:border-emerald-600' : 'text-gray-500 after:border-gray-200'}`}>
                            <span className={`flex items-center justify-center w-8 h-8 ${currentStep === 'payment' ? 'bg-blue-100 text-blue-600' : currentStep === 'review' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200 text-gray-700'} rounded-full lg:h-10 lg:w-10 shrink-0`}>
                                {currentStep === 'review' ? <CheckCircle2 className="w-5 h-5" /> : "2"}
                            </span>
                            <span className="ml-2 hidden sm:inline">Payment</span>
                        </li>
                        <li className={`flex items-center text-sm font-medium ${currentStep === 'review' ? 'text-blue-600' : 'text-gray-500'}`}>
                            <span className={`flex items-center justify-center w-8 h-8 ${currentStep === 'review' ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-700'} rounded-full lg:h-10 lg:w-10 shrink-0`}>
                                3
                            </span>
                            <span className="ml-2 hidden sm:inline">Review</span>
                        </li>
                    </ol>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content */}
                    <div className="lg:w-2/3">

                        {/* Step 1: Address */}
                        {currentStep === 'address' && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-in fade-in duration-300">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <MapPin className="text-blue-600 h-5 w-5" /> Select Delivery Address
                                </h2>

                                <div className="space-y-4 mb-8">
                                    {addresses.map(address => (
                                        <label
                                            key={address.id}
                                            className={`block cursor-pointer relative rounded-lg border p-4 sm:p-5 transition-colors ${selectedAddressId === address.id ? 'border-blue-600 bg-blue-50/50 outline outline-1 outline-blue-600' : 'border-gray-200 hover:border-blue-300'}`}
                                        >
                                            <div className="flex justify-between w-full">
                                                <div className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="address"
                                                        value={address.id}
                                                        checked={selectedAddressId === address.id}
                                                        onChange={() => setSelectedAddressId(address.id)}
                                                        className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                                                    />
                                                    <div className="ml-4">
                                                        <span className="block text-sm font-bold text-gray-900">{address.fullName}</span>
                                                        <span className="block text-sm text-gray-600 mt-1">{address.addressLine1}</span>
                                                        <span className="block text-sm text-gray-600">{address.city}, {address.state} {address.pincode}</span>
                                                        <span className="block text-sm text-gray-600 mt-2 font-medium">Contact: {address.phone}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </label>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                                    className="w-full mb-8 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-gray-400 transition-colors"
                                >
                                    <span className="text-blue-600 font-medium flex items-center gap-2">
                                        <span className="text-xl leading-none">{showNewAddressForm ? '−' : '+'}</span> {showNewAddressForm ? 'Cancel' : 'Add New Address'}
                                    </span>
                                </button>

                                {showNewAddressForm && (
                                    <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100 animate-in slide-in-from-top-4 duration-300">
                                        <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">New Shipping Address</h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <Input placeholder="Full Name" className="h-12 bg-white" />
                                            <Input placeholder="Phone Number" className="h-12 bg-white" />
                                            <Input placeholder="Address Line 1" className="h-12 bg-white sm:col-span-2" />
                                            <Input placeholder="City" className="h-12 bg-white" />
                                            <div className="grid grid-cols-2 gap-4">
                                                <Input placeholder="State" className="h-12 bg-white" />
                                                <Input placeholder="Pincode" className="h-12 bg-white" />
                                            </div>
                                        </div>
                                        <div className="flex justify-end mt-6">
                                            <Button onClick={() => setShowNewAddressForm(false)} className="bg-blue-600 text-white hover:bg-blue-700">
                                                Save & Select
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-end pt-4 border-t border-gray-100">
                                    <Button onClick={() => handleNextStep('payment')} className="w-full sm:w-auto px-8 group">
                                        Continue to Payment
                                        <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Payment */}
                        {currentStep === 'payment' && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-in fade-in duration-300">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <CreditCard className="text-blue-600 h-5 w-5" /> Select Payment Method
                                </h2>

                                <div className="space-y-4 mb-8">
                                    {/* UPI */}
                                    <label className={`block cursor-pointer relative rounded-lg border p-4 sm:p-5 transition-colors ${paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50/50 outline outline-1 outline-blue-600' : 'border-gray-200 hover:border-blue-300'}`}>
                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                name="payment"
                                                value="upi"
                                                checked={paymentMethod === 'upi'}
                                                onChange={() => setPaymentMethod('upi')}
                                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                                            />
                                            <div className="ml-4 flex items-center gap-3">
                                                <span className="font-bold text-gray-900">UPI (Google Pay, PhonePe, Paytm)</span>
                                            </div>
                                        </div>
                                        {paymentMethod === 'upi' && (
                                            <div className="mt-4 ml-8 animate-in slide-in-from-top-2 duration-200">
                                                <Input
                                                    placeholder="Enter UPI ID (e.g., username@okicici)"
                                                    className="max-w-xs h-12"
                                                />
                                            </div>
                                        )}
                                    </label>

                                    {/* Cards */}
                                    <label className={`block cursor-pointer relative rounded-lg border p-4 sm:p-5 transition-colors ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50/50 outline outline-1 outline-blue-600' : 'border-gray-200 hover:border-blue-300'}`}>
                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                name="payment"
                                                value="card"
                                                checked={paymentMethod === 'card'}
                                                onChange={() => setPaymentMethod('card')}
                                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                                            />
                                            <div className="ml-4 flex items-center gap-3">
                                                <CreditCard className="text-blue-600 h-5 w-5" />
                                                <span className="font-bold text-gray-900">Credit / Debit Card</span>
                                            </div>
                                        </div>
                                        {paymentMethod === 'card' && (
                                            <div className="mt-4 ml-8 grid gap-4 max-w-sm animate-in slide-in-from-top-2 duration-200">
                                                <Input placeholder="Card Number" className="h-12" />
                                                <div className="flex gap-4">
                                                    <Input placeholder="MM/YY" className="h-12" />
                                                    <Input placeholder="CVV" className="h-12" />
                                                </div>
                                                <Input placeholder="Name on Card" className="h-12" />
                                            </div>
                                        )}
                                    </label>

                                    {/* Cash on Delivery */}
                                    <label className={`block cursor-pointer relative rounded-lg border p-4 sm:p-5 transition-colors ${paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50/50 outline outline-1 outline-blue-600' : 'border-gray-200 hover:border-blue-300'}`}>
                                        <div className="flex items-center">
                                            <input
                                                type="radio"
                                                name="payment"
                                                value="cod"
                                                checked={paymentMethod === 'cod'}
                                                onChange={() => setPaymentMethod('cod')}
                                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-600"
                                            />
                                            <div className="ml-4 flex items-center gap-3">
                                                <Banknote className="text-emerald-600 h-5 w-5" />
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-gray-900">Cash on Delivery (COD)</span>
                                                    <span className="text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded mt-1 inline-block w-max font-medium">Available</span>
                                                </div>
                                            </div>
                                        </div>
                                        {paymentMethod === 'cod' && (
                                            <div className="mt-3 ml-8 text-sm text-gray-500 animate-in slide-in-from-top-2 duration-200">
                                                Pay with cash or scan UPI QR code at the time of delivery. Make sure you have exact change if paying by cash.
                                            </div>
                                        )}
                                    </label>
                                </div>

                                <div className="flex flex-col-reverse sm:flex-row justify-between items-center sm:items-stretch gap-4 pt-4 border-t border-gray-100">
                                    <Button variant="ghost" onClick={() => handleNextStep('address')} className="w-full sm:w-auto px-6 group font-medium">
                                        <ChevronLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back
                                    </Button>
                                    <Button onClick={() => handleNextStep('review')} className="w-full sm:w-auto px-8 group shadow-md text-white bg-blue-600 hover:bg-blue-700">
                                        Review Order
                                        <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Review */}
                        {currentStep === 'review' && (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8 animate-in fade-in duration-300">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <CheckCircle2 className="text-blue-600 h-5 w-5" /> Review Your Order
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-100">
                                    {/* Shipping Address Summary */}
                                    <div>
                                        <div className="flex justify-between items-center mb-3">
                                            <h3 className="font-semibold text-gray-900 text-sm">Shipping Address</h3>
                                            <button onClick={() => setCurrentStep('address')} className="text-sm font-medium text-blue-600 hover:underline">Change</button>
                                        </div>
                                        {addresses.filter(a => a.id === selectedAddressId).map(address => (
                                            <div key={address.id} className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-100">
                                                <span className="font-bold text-gray-900 block mb-1">{address.fullName}</span>
                                                {address.addressLine1},<br />
                                                {address.city}, {address.state} {address.pincode}<br />
                                                Phone: {address.phone}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Payment Method Summary */}
                                    <div>
                                        <div className="flex justify-between items-center mb-3">
                                            <h3 className="font-semibold text-gray-900 text-sm">Payment Method</h3>
                                            <button onClick={() => setCurrentStep('payment')} className="text-sm font-medium text-blue-600 hover:underline">Change</button>
                                        </div>
                                        <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg border border-gray-100 h-full flex items-center gap-3">
                                            {paymentMethod === 'cod' && (
                                                <><Banknote className="h-6 w-6 text-emerald-600" /> <span className="font-bold text-gray-900">Cash on Delivery</span></>
                                            )}
                                            {paymentMethod === 'upi' && (
                                                <><span className="font-bold text-blue-600 px-2 border rounded">UPI</span> <span className="font-bold text-gray-900">UPI Payment</span></>
                                            )}
                                            {paymentMethod === 'card' && (
                                                <><CreditCard className="h-6 w-6 text-blue-600" /> <span className="font-bold text-gray-900">Card Payment</span></>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="font-semibold text-gray-900 text-sm mb-4">Items ({itemCount})</h3>
                                    <ul className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
                                        {items.map((item) => (
                                            <li key={item.id} className="p-4 flex gap-4 bg-gray-50/50">
                                                <div className="h-16 w-16 bg-white border border-gray-200 rounded shrink-0 overflow-hidden relative">
                                                    <img src={item.product.images[0]} alt={item.product.name} className="object-cover w-full h-full" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.product.name}</h4>
                                                    <div className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</div>
                                                </div>
                                                <div className="text-right font-bold text-gray-900 text-sm shrink-0">
                                                    {formatPrice(item.product.price * item.quantity)}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col-reverse sm:flex-row justify-between items-center sm:items-stretch gap-4 pt-4 border-t border-gray-100">
                                    <Button variant="ghost" onClick={() => handleNextStep('payment')} className="w-full sm:w-auto px-6 group font-medium" disabled={isProcessing}>
                                        <ChevronLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back
                                    </Button>
                                    <Button
                                        onClick={handlePlaceOrder}
                                        className="w-full sm:w-auto px-10 text-white bg-blue-600 hover:bg-blue-700 h-14 text-base shadow-lg"
                                        isLoading={isProcessing}
                                    >
                                        Place Order & Pay
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 text-sm mb-6 border-b border-gray-100 pb-6">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                                    <span className="font-medium text-gray-900">{formatPrice(cartTotal)}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="font-medium text-gray-900">
                                        {SHIPPING_FEE === 0 ? <span className="text-green-600">Free</span> : formatPrice(SHIPPING_FEE)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <span className="text-base font-bold text-gray-900">Total Amount</span>
                                </div>
                                <span className="text-2xl font-bold text-gray-900">{formatPrice(finalTotal)}</span>
                            </div>

                            {currentStep === 'review' && (
                                <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-1 mt-4">
                                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                                    SSL Secured Checkout
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
