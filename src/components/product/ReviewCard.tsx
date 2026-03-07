import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { Review } from '@/types';

interface ReviewCardProps {
    review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
    // Format date correctly
    const formattedDate = new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
    }).format(new Date(review.date));

    return (
        <div className="border-b border-gray-100 py-6 last:border-0 hover:bg-gray-50/50 p-4 -mx-4 sm:mx-0 sm:p-0 sm:hover:bg-transparent rounded-lg transition-colors">
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center gap-2">
                        {review.userName}
                        {review.verifiedPurchase && (
                            <span className="flex items-center gap-1 text-[10px] sm:text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                <CheckCircle className="h-3 w-3" />
                                Verified Buyer
                            </span>
                        )}
                    </h4>
                    <span className="text-xs text-gray-500 mt-1 block">{formattedDate}</span>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'fill-gray-100 text-gray-200'
                                }`}
                        />
                    ))}
                </div>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                {review.comment}
            </p>

            {/* Helpful Action */}
            <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{review.helpful} people found this helpful</span>
                <button className="text-xs font-semibold text-gray-900 border border-gray-200 rounded px-2 py-1 hover:bg-gray-50 transition-colors">
                    Helpful
                </button>
            </div>
        </div>
    );
}
