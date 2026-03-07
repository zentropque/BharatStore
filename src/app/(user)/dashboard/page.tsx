'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Package, User, MapPin, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { user, isAuthenticated, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'addresses'>('orders');

    if (!isAuthenticated || !user) {
        return (
            <div className="container mx-auto px-4 py-24 text-center">
                <h2 className="text-2xl font-bold mb-4">You need to log in to view this page</h2>
                <Link
                    href="/login"
                    className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 bg-gray-900 text-white hover:bg-gray-800 h-10 px-4 py-2"
                >
                    Go to Login
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-8 lg:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Account</h1>
                        <p className="text-gray-500 mt-1">Welcome back, {user.firstName}!</p>
                    </div>
                    <Button variant="outline" onClick={logout} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-gray-200">
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                    </Button>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar Menu */}
                    <div className="lg:w-1/4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <nav className="flex flex-col">
                                <button
                                    onClick={() => setActiveTab('orders')}
                                    className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'}`}
                                >
                                    <Package className="h-5 w-5" />
                                    My Orders
                                </button>
                                <button
                                    onClick={() => setActiveTab('profile')}
                                    className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'}`}
                                >
                                    <User className="h-5 w-5" />
                                    Profile Details
                                </button>
                                <button
                                    onClick={() => setActiveTab('addresses')}
                                    className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'addresses' ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-l-4 border-transparent'}`}
                                >
                                    <MapPin className="h-5 w-5" />
                                    Saved Addresses
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:w-3/4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">

                            {/* Orders Tab */}
                            {activeTab === 'orders' && (
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Orders</h2>
                                    {user.orders && user.orders.length > 0 ? (
                                        <div className="space-y-6">
                                            {user.orders.map(order => (
                                                <div key={order.id} className="border border-gray-200 rounded-lg p-5">
                                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-4 mb-4 gap-4">
                                                        <div>
                                                            <p className="text-sm text-gray-500">Order ID: <span className="font-semibold text-gray-900">{order.id}</span></p>
                                                            <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <span className={`px-3 py-1 text-xs font-bold rounded-full ${order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>
                                                                {order.status.toUpperCase()}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="space-y-4">
                                                        {order.items.map(item => (
                                                            <div key={item.id} className="flex gap-4">
                                                                <div className="h-16 w-16 bg-gray-50 rounded overflow-hidden shrink-0">
                                                                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                                                                </div>
                                                                <div>
                                                                    <p className="font-medium text-gray-900 text-sm line-clamp-1">{item.product.name}</p>
                                                                    <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                                                        <p className="font-bold text-gray-900">Total: ₹{order.total.toLocaleString('en-IN')}</p>
                                                        <Button variant="outline" size="sm">View Details</Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                                            <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
                                            <Link
                                                href="/shop"
                                                className="inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-950 focus-visible:ring-offset-2 bg-gray-900 text-white hover:bg-gray-800 h-10 px-4 py-2"
                                            >
                                                Start Shopping
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Details</h2>
                                    <div className="max-w-md space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                            <input type="text" readOnly value={`${user.firstName} ${user.lastName}`} className="w-full border-gray-300 rounded-md shadow-sm bg-gray-50 cursor-not-allowed" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                            <input type="email" readOnly value={user.email} className="w-full border-gray-300 rounded-md shadow-sm bg-gray-50 cursor-not-allowed" />
                                        </div>
                                        <Button variant="outline" className="mt-4">Edit Profile</Button>
                                    </div>
                                </div>
                            )}

                            {/* Addresses Tab */}
                            {activeTab === 'addresses' && (
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex justify-between items-center">
                                        Saved Addresses
                                        <Button size="sm">+ Add New</Button>
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {user.addresses && user.addresses.length > 0 ? (
                                            user.addresses.map(address => (
                                                <div key={address.id} className="border border-gray-200 rounded-lg p-5 relative group">
                                                    {address.isDefault && <span className="absolute top-4 right-4 bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-1 rounded">Default</span>}
                                                    <p className="font-bold text-gray-900 mb-1">{address.fullName}</p>
                                                    <p className="text-sm text-gray-600">{address.addressLine1}</p>
                                                    {address.addressLine2 && <p className="text-sm text-gray-600">{address.addressLine2}</p>}
                                                    <p className="text-sm text-gray-600">{address.city}, {address.state} {address.pincode}</p>
                                                    <p className="text-sm text-gray-600 mt-2">Phone: {address.phone}</p>

                                                    <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3 invisible group-hover:visible">
                                                        <button className="text-sm text-blue-600 font-medium hover:underline">Edit</button>
                                                        <button className="text-sm text-red-600 font-medium hover:underline">Delete</button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-gray-500">No saved addresses found.</p>
                                        )}
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
