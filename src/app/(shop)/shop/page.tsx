'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, ChevronDown, Check, Search, X } from 'lucide-react';
import { products as allProducts } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { ProductCard } from '@/components/product/ProductCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

function ShopContent() {
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';
    const initialSearch = searchParams.get('q') || '';

    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [sortBy, setSortBy] = useState<SortOption>('featured');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    // Filtering & Sorting Logic
    const processedProducts = useMemo(() => {
        let result = [...allProducts];

        // Search filter
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
            );
        }

        // Category filter
        if (selectedCategory !== 'all') {
            result = result.filter((p) => {
                const cat = categories.find(c => c.slug === selectedCategory);
                return cat ? p.categoryId === cat.id : true;
            });
        }

        // Sorting
        switch (sortBy) {
            case 'newest':
                result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); // Very simple mock newest
                break;
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'featured':
            default:
                result.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
                break;
        }

        return result;
    }, [searchQuery, selectedCategory, sortBy]);

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSortBy('featured');
        setIsMobileFiltersOpen(false);
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Page Header */}
            <div className="bg-gray-50 border-b py-8 sm:py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Shop All Products</h1>
                    <p className="text-gray-500 max-w-2xl">
                        Browse our complete collection of premium electronics, smart home devices, and lifestyle accessories designed for modern living.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

                {/* Top Controls (Search & Sort) */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

                    {/* Mobile Filter Toggle */}
                    <Button
                        variant="outline"
                        className="lg:hidden w-full sm:w-auto flex items-center gap-2"
                        onClick={() => setIsMobileFiltersOpen(true)}
                    >
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters & Sort
                    </Button>

                    {/* Search Bar */}
                    <div className="relative w-full sm:w-80 lg:w-96 order-1 sm:order-none">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-10 rounded-md border border-gray-300 pl-10 pr-4 text-sm focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                        />
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>

                    {/* Desktop Sort Dropdown */}
                    <div className="hidden lg:flex items-center gap-2 shrink-0">
                        <span className="text-sm text-gray-500">Sort by:</span>
                        <div className="relative inline-block text-left group">
                            <button type="button" className="inline-flex justify-center items-center w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
                                {sortBy === 'featured' && 'Featured'}
                                {sortBy === 'newest' && 'Newest Arrivals'}
                                {sortBy === 'price-asc' && 'Price: Low to High'}
                                {sortBy === 'price-desc' && 'Price: High to Low'}
                                {sortBy === 'rating' && 'Highest Rated'}
                                <ChevronDown className="-mr-1 ml-2 h-4 w-4" aria-hidden="true" />
                            </button>

                            <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all z-20">
                                <div className="py-1">
                                    {[
                                        { value: 'featured', label: 'Featured' },
                                        { value: 'newest', label: 'Newest Arrivals' },
                                        { value: 'price-asc', label: 'Price: Low to High' },
                                        { value: 'price-desc', label: 'Price: High to Low' },
                                        { value: 'rating', label: 'Highest Rated' },
                                    ].map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => setSortBy(option.value as SortOption)}
                                            className="group flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 justify-between"
                                        >
                                            {option.label}
                                            {sortBy === option.value && <Check className="h-4 w-4 text-blue-600" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Desktop Sidebar Filters */}
                    <div className="hidden lg:block w-64 shrink-0">
                        <div className="sticky top-24 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <button
                                            className={`text-sm ${selectedCategory === 'all' ? 'font-bold text-blue-600 relative pl-4 before:absolute before:left-0 before:top-1.5 before:h-2 before:w-2 before:bg-blue-600 before:rounded-full' : 'text-gray-600 hover:text-gray-900'}`}
                                            onClick={() => setSelectedCategory('all')}
                                        >
                                            All Products
                                        </button>
                                    </li>
                                    {categories.map((category) => (
                                        <li key={category.id}>
                                            <button
                                                className={`text-sm text-left ${selectedCategory === category.slug ? 'font-bold text-blue-600 relative pl-4 before:absolute before:left-0 before:top-1.5 before:h-2 before:w-2 before:bg-blue-600 before:rounded-full' : 'text-gray-600 hover:text-gray-900'}`}
                                                onClick={() => setSelectedCategory(category.slug)}
                                            >
                                                {category.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {(searchQuery || selectedCategory !== 'all' || sortBy !== 'featured') && (
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-red-600 font-medium hover:underline flex items-center gap-1"
                                >
                                    <X className="h-4 w-4" /> Clear all filters
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Product Grid Area */}
                    <div className="flex-1">
                        <div className="mb-4 text-sm text-gray-500">
                            Showing <span className="font-semibold text-gray-900">{processedProducts.length}</span> products
                        </div>

                        {processedProducts.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                                {processedProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-gray-50 rounded-2xl border border-dashed border-gray-200 py-12">
                                <EmptyState
                                    icon={Search}
                                    title="No products found"
                                    description="We couldn't find any products matching your current filters. Try adjusting your search or categories."
                                    actionLabel="Clear Filters"
                                    actionHref="#"
                                />
                            </div>
                        )}

                        {/* Simple Pagination Mock */}
                        {processedProducts.length > 12 && (
                            <div className="mt-12 flex justify-center">
                                <Button variant="outline" className="w-full sm:w-auto">
                                    Load More Products
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Filters Modal */}
            {isMobileFiltersOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileFiltersOpen(false)} />
                    <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-6 shadow-xl animate-in slide-in-from-right duration-300">
                        <div className="flex items-center justify-between px-4">
                            <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                            <button
                                type="button"
                                className="flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500"
                                onClick={() => setIsMobileFiltersOpen(false)}
                            >
                                <span className="sr-only">Close menu</span>
                                <X className="h-6 w-6" aria-hidden="true" />
                            </button>
                        </div>

                        {/* Mobile Filters Form */}
                        <div className="mt-4 border-t border-gray-200">
                            <div className="px-4 py-6">
                                <h3 className="font-medium text-gray-900 mb-4">Sort By</h3>
                                <div className="space-y-4">
                                    {[
                                        { value: 'featured', label: 'Featured' },
                                        { value: 'newest', label: 'Newest Arrivals' },
                                        { value: 'price-asc', label: 'Price: Low to High' },
                                        { value: 'price-desc', label: 'Price: High to Low' },
                                        { value: 'rating', label: 'Highest Rated' },
                                    ].map((option) => (
                                        <div key={option.value} className="flex items-center">
                                            <input
                                                id={`sort-${option.value}`}
                                                name="sort[]"
                                                type="radio"
                                                checked={sortBy === option.value}
                                                onChange={() => setSortBy(option.value as SortOption)}
                                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <label htmlFor={`sort-${option.value}`} className="ml-3 text-sm text-gray-600">
                                                {option.label}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t border-gray-200 px-4 py-6">
                                <h3 className="font-medium text-gray-900 mb-4">Categories</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <input
                                            id="cat-all"
                                            name="category[]"
                                            type="radio"
                                            checked={selectedCategory === 'all'}
                                            onChange={() => setSelectedCategory('all')}
                                            className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <label htmlFor="cat-all" className="ml-3 text-sm text-gray-600">
                                            All Products
                                        </label>
                                    </div>
                                    {categories.map((category) => (
                                        <div key={category.id} className="flex items-center">
                                            <input
                                                id={`cat-${category.slug}`}
                                                name="category[]"
                                                type="radio"
                                                checked={selectedCategory === category.slug}
                                                onChange={() => setSelectedCategory(category.slug)}
                                                className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <label htmlFor={`cat-${category.slug}`} className="ml-3 text-sm text-gray-600">
                                                {category.name}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto px-4 pt-6 flex gap-2">
                            <Button variant="outline" className="w-1/2" onClick={clearFilters}>
                                Clear
                            </Button>
                            <Button className="w-1/2 bg-blue-600 hover:bg-blue-700" onClick={() => setIsMobileFiltersOpen(false)}>
                                Apply
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading shop...</div>}>
            <ShopContent />
        </Suspense>
    );
}
