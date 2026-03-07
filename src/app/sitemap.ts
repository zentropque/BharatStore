import { MetadataRoute } from 'next';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://bharatshop.in';

    const staticPages = [
        '',
        '/shop',
        '/about',
        '/contact',
        '/faq',
        '/track-order',
        '/policies/shipping',
        '/policies/returns',
        '/policies/privacy',
        '/policies/terms',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    const productPages = products.map((product) => ({
        url: `${baseUrl}/product/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
    }));

    return [...staticPages, ...productPages];
}
