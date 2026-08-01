/**
 * Series Detail Page
 * Dynamic route for displaying series details
 * Route: /series/[slug]
 */

import { SeriesPageView } from '@/features/series/views/series-page-view';

interface SeriesPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function SeriesPage({ params }: SeriesPageProps) {
    const { slug } = await params;

    return <SeriesPageView slug={slug} />;
}

/**
 * Generate static parameters for ISR (Incremental Static Regeneration)
 * This tells Next.js which series slugs to pre-render at build time
 */
export async function generateStaticParams() {
    // For now, generate common series
    // In production, fetch from database
    return [
        { slug: 'neon-resonance' },
        { slug: 'shadow-strike' },
        { slug: 'mecha-genesis' },
        { slug: 'whispers-in-the-rain' },
        { slug: 'rise-of-the-rebellion' },
    ];
}

/**
 * Metadata for the page
 * Update dynamically based on series data
 */
export async function generateMetadata({ params }: SeriesPageProps) {
    const { slug } = await params;

    // In production, fetch actual series data for metadata
    return {
        title: `Series Details - AetherStream`,
        description: 'Watch anime and series on AetherStream',
    };
}
