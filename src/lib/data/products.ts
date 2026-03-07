import { Product } from '@/types';

export const products: Product[] = [
    {
        id: 'prod-1',
        name: 'Aura Sync Smart Watch Pro',
        slug: 'aura-sync-smart-watch-pro',
        description: 'Track your health, receive notifications, and stay connected with the Aura Sync Smart Watch Pro. Features an AMOLED display, 14-day battery life, and comprehensive fitness tracking.',
        price: 3999,
        compareAtPrice: 5999,
        options: [
            {
                id: 'opt-color',
                name: 'Color',
                options: ['Midnight Black', 'Rose Gold', 'Ocean Blue']
            }
        ],
        images: [
            'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-2',
        rating: 4.8,
        reviewsCount: 1245,
        isTrending: true,
        inStock: true,
        stockCount: 150,
        sku: 'AUR-SW-PRO',
        features: [
            '1.43" AMOLED Display',
            'Blood Oxygen & Heart Rate Monitoring',
            '14-Day Battery Life',
            'IP68 Water Resistant',
            '100+ Sports Modes'
        ]
    },
    {
        id: 'prod-2',
        name: 'Zenith Noise Cancelling Earbuds',
        slug: 'zenith-noise-cancelling-earbuds',
        description: 'Immerse yourself in pure sound with Active Noise Cancellation. The Zenith Earbuds deliver crystal-clear audio with deep bass and a comfortable, ergonomic fit for all-day wear.',
        price: 2499,
        compareAtPrice: 4999,
        options: [
            {
                id: 'opt-color',
                name: 'Color',
                options: ['Matte Black', 'Pearl White']
            }
        ],
        images: [
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1606220588913-b3aec4ce53de?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-2',
        rating: 4.5,
        reviewsCount: 856,
        isTrending: true,
        inStock: true,
        stockCount: 300,
        sku: 'ZEN-EB-ANC',
        features: [
            'Active Noise Cancellation up to 40dB',
            '30 Hours Total Playtime',
            '10mm Dynamic Drivers',
            'Bluetooth 5.3',
            'Dual Mics for Clear Calls'
        ]
    },
    {
        id: 'prod-3',
        name: 'Lumina Smart LED Bulb 9W',
        slug: 'lumina-smart-led-bulb-9w',
        description: 'Set the perfect mood with 16 million colors to choose from. Sync your lights with music, set schedules, and control everything via voice commands with Alexa or Google Assistant.',
        price: 699,
        compareAtPrice: 1299,
        options: [
            { id: 'opt-pack', name: 'Pack Size', options: ['1-Pack', '2-Pack', '4-Pack'] }
        ],
        images: [
            'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-1',
        rating: 4.3,
        reviewsCount: 2043,
        isNew: true,
        inStock: true,
        stockCount: 500,
        sku: 'LUM-SBB-9W',
        features: [
            '16 Million Colors',
            'Voice Control (Alexa/Google)',
            'Music Sync',
            'No Hub Required',
            'Energy Efficient'
        ]
    },
    {
        id: 'prod-4',
        name: 'Titanium Fast Charge Power Bank 20000mAh',
        slug: 'titanium-fast-charge-power-bank-20000mah',
        description: 'Never run out of power on the go. This high-capacity power bank supports 22.5W fast charging, features multiple ports, and comes in a sleek, airline-approved design.',
        price: 1899,
        compareAtPrice: 2499,
        options: [],
        images: [
            'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-3',
        rating: 4.7,
        reviewsCount: 342,
        inStock: true,
        stockCount: 120,
        sku: 'TIT-PB-20K',
        features: [
            '20000mAh High Capacity',
            '22.5W Two-Way Fast Charging',
            'Type-C PD Support',
            'LED Charge Indicator',
            'Multiple Protection Features'
        ]
    },
    {
        id: 'prod-5',
        name: 'ErgoPro Adjustable Laptop Stand',
        slug: 'ergopro-adjustable-laptop-stand',
        description: 'Improve your posture and reduce neck strain with the ErgoPro laptop stand. Made from premium aluminum alloy, it features 6 adjustable cooling angles and folds flat for easy transport.',
        price: 999,
        compareAtPrice: 1999,
        options: [
            { id: 'opt-color', name: 'Color', options: ['Silver', 'Space Gray'] }
        ],
        images: [
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-5',
        rating: 4.6,
        reviewsCount: 512,
        inStock: true,
        stockCount: 200,
        sku: 'ERG-LS-AL',
        features: [
            'Premium Aluminum Alloy',
            '6 Adjustable Angles',
            'Foldable & Portable',
            'Anti-slip Silicone Pads',
            'Heat Dissipation Design'
        ]
    },
    {
        id: 'prod-6',
        name: 'Phantom RGB Mechanical Keyboard',
        slug: 'phantom-rgb-mechanical-keyboard',
        description: 'Elevate your gaming with tactile mechanical switches. Features per-key RGB lighting, anti-ghosting technology, and an ergonomic wrist rest for long gaming sessions.',
        price: 3499,
        compareAtPrice: 5999,
        options: [
            { id: 'opt-switch', name: 'Switch Type', options: ['Blue (Clicky)', 'Red (Linear)', 'Brown (Tactile)'] }
        ],
        images: [
            'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-4',
        rating: 4.9,
        reviewsCount: 289,
        isTrending: true,
        inStock: true,
        stockCount: 50,
        sku: 'PHA-KB-RGB',
        features: [
            'Custom Mechanical Switches',
            '16.8M RGB Backlighting',
            '100% Anti-Ghosting',
            'Detachable Magnetic Wrist Rest',
            'Braided USB Cable'
        ]
    },
    {
        id: 'prod-7',
        name: 'Vigor Smart Body Composition Scale',
        slug: 'vigor-smart-body-composition-scale',
        description: 'Track more than just your weight. The Vigor Smart Scale measures 13 essential body metrics including body fat, BMI, and muscle mass, syncing seamlessly with your fitness app.',
        price: 1499,
        compareAtPrice: 2999,
        options: [],
        images: [
            'https://images.unsplash.com/photo-1510017803434-a89939842183?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-6',
        rating: 4.4,
        reviewsCount: 671,
        isNew: true,
        inStock: true,
        stockCount: 85,
        sku: 'VIG-BS-13',
        features: [
            '13 Body Metrics Tracking',
            'High Precision Sensors',
            'App Integration (iOS & Android)',
            'Up to 16 User Profiles',
            'ITO Conductive Glass'
        ]
    },
    {
        id: 'prod-8',
        name: 'Crystal Clear Tempered Glass Set (2-Pack)',
        slug: 'crystal-clear-tempered-glass',
        description: 'Protect your valuable screen from scratches and drops. Offering 9H hardness, edge-to-edge coverage, and an oleophobic coating that repels fingerprints.',
        price: 399,
        compareAtPrice: 999,
        options: [
            { id: 'opt-model', name: 'Phone Model', options: ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15', 'Galaxy S24 Ultra', 'Galaxy S24'] }
        ],
        images: [
            'https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&q=80&w=800'
        ],
        categoryId: 'cat-3',
        rating: 4.2,
        reviewsCount: 4520,
        inStock: true,
        stockCount: 1000,
        sku: 'CRY-TG-2P',
        features: [
            '9H Hardness Rating',
            'Oleophobic Coating',
            'Easy Installation Kit',
            'HD Clarity',
            'Shatterproof Design'
        ]
    }
];

export const getFeaturedProducts = (count: number = 4) => {
    return products.filter(p => p.isTrending).slice(0, count);
};

export const getProductBySlug = (slug: string) => {
    return products.find(p => p.slug === slug);
};

export const getProductsByCategory = (categoryId: string) => {
    return products.filter(p => p.categoryId === categoryId);
};
