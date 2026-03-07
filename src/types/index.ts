export interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
    description?: string;
}

export interface ProductVariant {
    id: string;
    name: string; // e.g., 'Size', 'Color'
    options: string[];
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    options: ProductVariant[];
    price: number;
    compareAtPrice?: number;
    images: string[];
    categoryId: string;
    rating: number;
    reviewsCount: number;
    isNew?: boolean;
    isTrending?: boolean;
    inStock: boolean;
    stockCount: number;
    sku: string;
    features?: string[];
}

export interface CartItem {
    id: string;
    productId: string;
    variantSelections?: Record<string, string>; // e.g., { Size: 'M', Color: 'Red' }
    quantity: number;
    product: Product;
}

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    name?: string; // Derived or explicitly set in some parts of the app
    orders: Order[];
    addresses: Address[];
}

export interface Address {
    id: string;
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string; // Indian ZIP code
    isDefault: boolean;
}

export type PaymentMethod = 'upi' | 'card' | 'cod';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
    id: string;
    userId?: string;
    items: CartItem[];
    subtotal: number;
    shipping: number;
    discount: number;
    total: number;
    status: OrderStatus;
    shippingAddress: Address;
    paymentMethod: PaymentMethod;
    createdAt: string;
    estimatedDelivery: string;
    totalAmount?: number; // Alias for total used in dashboard
}

export interface Review {
    id: string;
    productId: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
    helpful: number;
    verifiedPurchase: boolean;
    images?: string[];
}
