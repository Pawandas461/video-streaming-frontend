'use client';

import Link from 'next/link';

export function Hero() {
    return (
        <section className="relative w-full h-[819px] min-h-[600px] bg-surface-deep overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    alt="Hero background"
                    className="w-full h-full object-cover object-center opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUm3mRjQnO7jtXyZVH9mSCVmdfX3M9hfBXUkHZY3TjUz5BhKVnu_rmaI6DUpDGmGBYOGPiW40hAACufd9p12wAYV7PB_oJaCs8nvTPPeARY65Cv_7QMSoRyLuwMeyjbHN1ErIZVa0i2Ua5jtPN23GcGtjHyy0wC1A4FnvszBlJ6AAIwOr42QrXJY98mGVVbSlPkHxiq-vQJZF8BfPMFSl2ctzUI4ShKjP2aiLjUk8UyFGEah9Xim7ftIbqXCqcKjDGZTeY_AxzGlc"
                />
                <div className="absolute inset-0 hero-gradient"></div>
            </div>
            {/* Hero Content */}
            <div className="absolute bottom-0 left-0 w-full px-margin-desktop md:px-margin-desktop max-w-container-max mx-auto pb-24 z-10 flex flex-col justify-end h-full">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-accent-pink text-surface-deep font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider">
                            New Episode
                        </span>
                        <span className="bg-tertiary text-on-tertiary font-label-sm text-label-sm px-3 py-1 rounded-full">
                            HD
                        </span>
                        <span className="bg-tertiary text-on-tertiary font-label-sm text-label-sm px-3 py-1 rounded-full">
                            Sub/Dub
                        </span>
                    </div>
                    <h1 className="font-display-lg text-display-lg text-primary mb-4 shadow-sm drop-shadow-lg leading-tight">
                        NEON GENESIS: AETHER
                    </h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 line-clamp-3 max-w-xl">
                        In a dystopian future where reality blurs with the digital realm, a rogue hacker discovers a conspiracy that could
                        unravel the very fabric of human existence. The ultimate cyberpunk experience awaits.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="/series/neon-resonance">
                            <button className="bg-primary text-surface-deep font-title-lg text-title-lg px-8 py-3 rounded-lg hover:scale-105 transition-transform duration-200 flex items-center gap-2">
                                <span className="material-symbols-outlined">play_arrow</span>
                                Watch Now
                            </button>
                        </Link>
                        <button className="border border-outline-variant text-primary font-title-lg text-title-lg px-8 py-3 rounded-lg hover:bg-surface-elevated transition-colors duration-200 flex items-center gap-2 bg-surface-deep/50 backdrop-blur-sm">
                            <span className="material-symbols-outlined">add</span>
                            My List
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
