import { Review } from '@/types';

export const mockReviews: Review[] = [
    {
        id: 'rev-1',
        productId: 'prod-1',
        userId: 'user-1',
        userName: 'Rahul Sharma',
        rating: 5,
        comment: 'Absolutely love this smartwatch! The AMOLED display is stunning and battery life is exactly as advertised. I easily get 12-14 days on a single charge. The fitness tracking, especially heart rate and sleep monitoring, seems very accurate. Delivered via COD smoothly.',
        date: '2023-11-15T10:30:00Z',
        helpful: 45,
        verifiedPurchase: true,
    },
    {
        id: 'rev-2',
        productId: 'prod-1',
        userId: 'user-2',
        userName: 'Priya Patel',
        rating: 4,
        comment: 'Great build quality for the price. The UI is very smooth. Giving 4 stars because the companion app could use some UI improvements, but overall a solid purchase.',
        date: '2023-12-02T14:45:00Z',
        helpful: 12,
        verifiedPurchase: true,
    },
    {
        id: 'rev-3',
        productId: 'prod-2',
        userId: 'user-3',
        userName: 'Anand Kumar',
        rating: 5,
        comment: 'The ANC on these earbuds is incredible! Better than some 10k+ branded ones I\'ve tried. Bass is punchy but not overwhelming. Very comfortable for long calls too.',
        date: '2024-01-10T09:15:00Z',
        helpful: 89,
        verifiedPurchase: true,
    },
    {
        id: 'rev-4',
        productId: 'prod-2',
        userId: 'user-4',
        userName: 'Neha Gupta',
        rating: 4,
        comment: 'Good sound quality and battery life is decent. The case feels a bit plasticky, but for this price tag, I have no serious complaints.',
        date: '2024-01-25T16:20:00Z',
        helpful: 5,
        verifiedPurchase: true,
    },
    {
        id: 'rev-5',
        productId: 'prod-3',
        userId: 'user-5',
        userName: 'Vikram Singh',
        rating: 5,
        comment: 'Setup was a breeze with Alexa. The colors are very vibrant and the music sync feature is super fun for house parties. Highly recommend getting the 4-pack.',
        date: '2024-02-05T11:10:00Z',
        helpful: 34,
        verifiedPurchase: true,
    }
];

export const getReviewsByProductId = (productId: string) => {
    return mockReviews.filter(r => r.productId === productId);
};
