/**
 * Series Page View
 * Main view that orchestrates all sections of the series detail page
 * Server component - can do async operations
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SeriesDetail } from '../types/series.types';
import { seriesService } from '../services/series.service';
import { SeriesHero } from '../components/series-hero';
import { SeriesHeroSkeleton } from '@/shared/skeletons/series-hero-skeleton';
import { SeasonsContainer } from '../containers/seasons-container';
import { EpisodesContainer } from '../containers/episodes-container';
import { CastContainer } from '../containers/cast-container';
import { ReviewsContainer } from '../containers/reviews-container';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/footer';

interface SeriesPageViewProps {
    slug: string;
}

export function SeriesPageView({ slug }: SeriesPageViewProps) {
    const router = useRouter();
    const [series, setSeries] = useState<SeriesDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedSeasonId, setSelectedSeasonId] = useState<string>('s1-neon'); // Will be updated when series loads

    // Fetch series data
    useEffect(() => {
        const fetchSeries = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const data = await seriesService.getSeriesBySlug(slug);

                if (!data) {
                    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/videos/${slug}`);
                    if (res.ok) {
                        const videoData = await res.json();
                        setSeries({
                            id: videoData._id,
                            slug: videoData._id,
                            title: videoData.title,
                            description: videoData.description || 'Uploaded Video',
                            rating: 5,
                            totalSeasons: 0,
                            contentType: 'movie',
                            genres: ['User Upload'],
                            releaseDate: videoData.createdAt || new Date().toISOString(),
                            status: 'completed',
                            heroImage: videoData.thumbnailUrl || 'https://images.unsplash.com/photo-1536440936686-d82f1c8a88e2?w=1200&h=800&fit=crop',
                            creators: ['You'],
                            isStandalone: true
                        });
                    } else {
                        setError('Series not found');
                        setSeries(null);
                    }
                } else {
                    setSeries(data);
                }
            } catch (err) {
                setError('Failed to load series');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSeries();
    }, [slug]);

    // Handle season change
    const handleSeasonChange = (seasonId: string) => {
        setSelectedSeasonId(seasonId);
    };

    // Handle play action
    const handlePlay = () => {
        if (series?.isStandalone) {
            router.push(`/watch/video/${series.id}`);
        } else {
            router.push(`/watch/${slug}/s/1/e/1`);
        }
    };

    // Handle add to list
    const handleAddToList = () => {
        console.log('Add to list clicked');
        // TODO: Add to user's list
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen bg-background text-on-background antialiased font-body-md">
                <Navbar />
                <SeriesHeroSkeleton />
                <div className="max-w-container-max mx-auto px-margin-desktop mt-12 flex flex-col gap-12 pb-20">
                    <div className="h-12 w-32 bg-surface-container rounded-lg animate-pulse" />
                    <div className="h-96 w-full bg-surface-container rounded-xl animate-pulse" />
                </div>
                <Footer />
            </div>
        );
    }

    // Error state
    if (error || !series) {
        return (
            <div className="min-h-screen bg-background text-on-background antialiased font-body-md flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center px-margin-desktop">
                <div className="text-center">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                        {error === 'Series not found' ? 'Series Not Found' : 'Error Loading Series'}
                    </h1>
                    <p className="text-on-surface-variant mb-6 max-w-xl">
                        {error === 'Series not found'
                            ? 'The series you are looking for does not exist.'
                            : 'An error occurred while loading the series. Please try again later.'}
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-primary text-surface-deep font-title-lg text-title-lg px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-body-md">
            <Navbar />
            <main className="flex-grow pt-0 pb-20">
                <SeriesHero
                    series={series}
                    onPlay={handlePlay}
                    onAddToList={handleAddToList}
                />

                <div className="max-w-container-max mx-auto px-margin-desktop mt-12 flex flex-col gap-12">
                    {series.totalSeasons > 0 && !series.isStandalone && (
                        <section className="relative px-4">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-headline-md text-headline-md text-primary">
                                    Episodes
                                </h2>
                            </div>
                        <SeasonsContainer
                            seriesId={series.id}
                            onSeasonChange={handleSeasonChange}
                        />

                            <div className="mt-8">
                            <EpisodesContainer
                                seasonId={selectedSeasonId}
                                seriesSlug={series.slug}
                            />
                        </div>
                    </section>
                )}

                    <section className="relative px-4">
                        <CastContainer seriesId={series.id} />
                    </section>

                    <section className="relative px-4">
                        <ReviewsContainer seriesId={series.id} />
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}
