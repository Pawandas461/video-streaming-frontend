/**
 * Dummy Data for Series Details Page
 * This data is temporary - will be replaced by real API calls later
 * Service layer abstracts this away, so components won't change when we switch to API
 */

import { SeriesDetail, Season, Episode, CastMember, Review } from '../types/series.types';

export const seriesList: SeriesDetail[] = [
    {
        id: '1',
        slug: 'neon-resonance',
        title: 'Neon Resonance',
        description:
            'In a sprawling metropolis where memories can be extracted and sold on the black market, a rogue archivist uncovers a conspiracy that threatens the very fabric of human consciousness.',
        rating: 4.9,
        totalSeasons: 3,
        contentType: 'anime',
        genres: ['Sci-Fi', 'Cyberpunk', 'Thriller'],
        releaseDate: '2023-01-15',
        status: 'airing',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUm3mRjQnO7jtXyZVH9mSCVmdfX3M9hfBXUkHZY3TjUz5BhKVnu_rmaI6DUpDGmGBYOGPiW40hAACufd9p12wAYV7PB_oJaCs8nvTPPeARY65Cv_7QMSoRyLuwMeyjbHN1ErIZVa0i2Ua5jtPN23GcGtjHyy0wC1A4FnvszBlJ6AAIwOr42QrXJY98mGVVbSlPkHxiq-vQJZF8BfPMFSl2ctzUI4ShKjP2aiLjUk8UyFGEah9Xim7ftIbqXCqcKjDGZTeY_AxzGlc',
        posterImage:
            'https://images.unsplash.com/photo-1533613220915-121e63e850f7?w=400&h=600&fit=crop',
        creators: ['Sarah Chen', 'David Vane'],
    },
    {
        id: '2',
        slug: 'shadow-strike',
        title: 'Shadow Strike',
        description:
            'An elite team of operatives operates in the shadows, taking on missions that official agencies cannot acknowledge. Each operation pushes them closer to a truth that could change everything.',
        rating: 4.9,
        totalSeasons: 2,
        contentType: 'anime',
        genres: ['Action', 'Cyberpunk', 'Drama'],
        releaseDate: '2023-06-10',
        status: 'completed',
        heroImage: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=1920&h=850&fit=crop',
        posterImage:
            'https://images.unsplash.com/photo-1513107261144-433b0106bef1?w=400&h=600&fit=crop',
        creators: ['Marcus Sterling'],
    },
    {
        id: '3',
        slug: 'mecha-genesis',
        title: 'Mecha Genesis',
        description:
            'The discovery of ancient alien technology ignites a new era of mecha warfare. Pilots must learn to synchronize with their machines or risk losing everything in the next conflict.',
        rating: 4.8,
        totalSeasons: 2,
        contentType: 'anime',
        genres: ['Sci-Fi', 'Mecha', 'Action'],
        releaseDate: '2024-01-20',
        status: 'airing',
        heroImage: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=1920&h=850&fit=crop',
        posterImage:
            'https://images.unsplash.com/photo-1484042512201-d3fee14d3e1a?w=400&h=600&fit=crop',
        creators: ['Akira Yamamoto', 'Nina Rodriguez'],
    },
    {
        id: '4',
        slug: 'whispers-in-the-rain',
        title: 'Whispers in the Rain',
        description:
            'A former detective and a mysterious stranger cross paths in a rain-soaked city, uncovering secrets that someone desperately wants to keep buried.',
        rating: 4.6,
        totalSeasons: 1,
        contentType: 'movie',
        genres: ['Drama', 'Mystery', 'Thriller'],
        releaseDate: '2023-11-05',
        status: 'completed',
        heroImage: 'https://images.unsplash.com/photo-1551632786-de41ec16a91b?w=1920&h=850&fit=crop',
        posterImage:
            'https://images.unsplash.com/photo-1543536632-18a674529f22?w=400&h=600&fit=crop',
        creators: ['Claire Whitmore'],
    },
    {
        id: '5',
        slug: 'rise-of-the-rebellion',
        title: 'Rise of the Rebellion',
        description:
            'In a kingdom ruled by tyranny, a group of unlikely heroes emerges to challenge the empire. Their journey will test their bonds, their beliefs, and their will to survive.',
        rating: 4.9,
        totalSeasons: 2,
        contentType: 'series',
        genres: ['Fantasy', 'Action', 'Drama'],
        releaseDate: '2024-03-15',
        status: 'airing',
        heroImage: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=1920&h=850&fit=crop',
        posterImage:
            'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=600&fit=crop',
        creators: ['Elena Volkov', 'James Mitchell'],
    },
];

export const seasonsList: Season[] = [
    // Neon Resonance - 3 seasons
    { id: 's1-neon', number: 1, title: 'Season 1: Extraction Protocol', episodeCount: 8 },
    { id: 's2-neon', number: 2, title: 'Season 2: Memory Wars', episodeCount: 8 },
    { id: 's3-neon', number: 3, title: 'Season 3: Consciousness Collapse', episodeCount: 8 },

    // Shadow Strike - 2 seasons
    { id: 's1-shadow', number: 1, title: 'Season 1: First Contact', episodeCount: 8 },
    { id: 's2-shadow', number: 2, title: 'Season 2: Escalation', episodeCount: 8 },

    // Mecha Genesis - 2 seasons
    { id: 's1-mecha', number: 1, title: 'Season 1: Awakening', episodeCount: 8 },
    { id: 's2-mecha', number: 2, title: 'Season 2: Evolution', episodeCount: 8 },

    // Whispers in the Rain - 1 season (movie)
    { id: 's1-whispers', number: 1, title: 'Full Feature', episodeCount: 1 },

    // Rise of the Rebellion - 2 seasons
    { id: 's1-rebellion', number: 1, title: 'Season 1: Uprising', episodeCount: 8 },
    { id: 's2-rebellion', number: 2, title: 'Season 2: Siege', episodeCount: 8 },
];

export const episodesList: Episode[] = [
    // Neon Resonance Season 1
    {
        id: 'ep-1-s1',
        episodeNumber: 1,
        seasonNumber: 1,
        title: 'Circuit Break',
        duration: '54m',
        description:
            'Eara takes on a dangerous new assignment seeking to recover memories from a dead archivist, only to discover a conspiracy far larger than she imagined.',
        image: 'https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=400&h=225&fit=crop',
        releaseDate: '2023-01-15',
    },
    {
        id: 'ep-2-s1',
        episodeNumber: 2,
        seasonNumber: 1,
        title: 'The Refuge',
        duration: '53m',
        description:
            'Hunted by corporate enforcers, Eara seeks refuge in the abandoned lower city, seeking clues about the dead archivist.',
        image: 'https://images.unsplash.com/photo-1551632786-de41ec16a91b?w=400&h=225&fit=crop',
        releaseDate: '2023-01-22',
    },
    {
        id: 'ep-3-s1',
        episodeNumber: 3,
        seasonNumber: 1,
        title: 'Neon Festival',
        duration: '56m',
        description:
            'At a neon festival in the city, Eara must pull off a heist during the city\'s annual neon festival to acquire the memory chip.',
        image: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=400&h=225&fit=crop',
        releaseDate: '2023-01-29',
    },
    {
        id: 'ep-4-s1',
        episodeNumber: 4,
        seasonNumber: 1,
        title: 'Shadow Protocol',
        description:
            'Eara infiltrates the high-security district to find a secret back-door in the extraction network.',
        duration: '53m',
        image: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=400&h=225&fit=crop',
        releaseDate: '2023-02-05',
    },
    {
        id: 'ep-5-s1',
        episodeNumber: 5,
        seasonNumber: 1,
        title: 'Digital Ghost',
        duration: '52m',
        description:
            'A mysterious contact provides Eara with something unexpected - an AI with partial consciousness from the dead archivist.',
        image: 'https://images.unsplash.com/photo-1538056387633-dea1336ce337?w=400&h=225&fit=crop',
        releaseDate: '2023-02-12',
    },
    {
        id: 'ep-6-s1',
        episodeNumber: 6,
        seasonNumber: 1,
        title: 'Neon Breach',
        duration: '54m',
        description:
            'The team prepares for the final assault on the neural network housing the full consciousness.',
        image: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=400&h=225&fit=crop',
        releaseDate: '2023-02-19',
    },
    {
        id: 'ep-7-s1',
        episodeNumber: 7,
        seasonNumber: 1,
        title: 'Signal Loss',
        duration: '55m',
        description:
            'Communication breaks down within the resistance as insider betrayals threaten the operation.',
        image: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=400&h=225&fit=crop',
        releaseDate: '2023-02-26',
    },
    {
        id: 'ep-8-s1',
        episodeNumber: 8,
        seasonNumber: 1,
        title: 'Resonance',
        duration: '56m',
        description:
            'The season finale: Eara faces the full truth about the conspiracy and humanity\'s future.',
        image: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=400&h=225&fit=crop',
        releaseDate: '2023-03-05',
    },

    // Shadow Strike Season 1
    {
        id: 'ep-1-shadow-s1',
        episodeNumber: 1,
        seasonNumber: 1,
        title: 'First Contact',
        duration: '54m',
        description: 'An elite team of operatives receives their first mission: infiltrate a secure facility without being detected.',
        image: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=400&h=225&fit=crop',
        releaseDate: '2023-06-10',
    },
    {
        id: 'ep-2-shadow-s1',
        episodeNumber: 2,
        seasonNumber: 1,
        title: 'Extraction',
        duration: '53m',
        description: 'The team extracts a high-value target from a hostile nation, but nothing goes according to plan.',
        image: 'https://images.unsplash.com/photo-1551632786-de41ec16a91b?w=400&h=225&fit=crop',
        releaseDate: '2023-06-17',
    },
    {
        id: 'ep-3-shadow-s1',
        episodeNumber: 3,
        seasonNumber: 1,
        title: 'Compromise',
        duration: '54m',
        description: 'A mole is discovered in the team. Trust crumbles as alliances are questioned.',
        image: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=400&h=225&fit=crop',
        releaseDate: '2023-06-24',
    },
    {
        id: 'ep-4-shadow-s1',
        episodeNumber: 4,
        seasonNumber: 1,
        title: 'Exposed',
        duration: '52m',
        description: 'The team is exposed and must go on the run while uncovering the truth.',
        image: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=400&h=225&fit=crop',
        releaseDate: '2023-07-01',
    },
    {
        id: 'ep-5-shadow-s1',
        episodeNumber: 5,
        seasonNumber: 1,
        title: 'Deep Cover',
        duration: '55m',
        description: 'One operative must go undercover in the enemy organization to gather intelligence.',
        image: 'https://images.unsplash.com/photo-1538056387633-dea1336ce337?w=400&h=225&fit=crop',
        releaseDate: '2023-07-08',
    },
    {
        id: 'ep-6-shadow-s1',
        episodeNumber: 6,
        seasonNumber: 1,
        title: 'Infiltration',
        duration: '53m',
        description: 'The deeper operative discovers a network larger than anyone anticipated.',
        image: 'https://images.unsplash.com/photo-1551632786-de41ec16a91b?w=400&h=225&fit=crop',
        releaseDate: '2023-07-15',
    },
    {
        id: 'ep-7-shadow-s1',
        episodeNumber: 7,
        seasonNumber: 1,
        title: 'Double Agent',
        duration: '54m',
        description: 'Loyalties are tested when the operative must decide between their mission and their team.',
        image: 'https://images.unsplash.com/photo-1579546395798-f45ee049b963?w=400&h=225&fit=crop',
        releaseDate: '2023-07-22',
    },
    {
        id: 'ep-8-shadow-s1',
        episodeNumber: 8,
        seasonNumber: 1,
        title: 'Convergence',
        duration: '56m',
        description: 'Season 1 finale: All plots converge in a climactic confrontation.',
        image: 'https://images.unsplash.com/photo-1578375050066-0eb6308da1b9?w=400&h=225&fit=crop',
        releaseDate: '2023-07-29',
    },
];

export const castList: CastMember[] = [
    // Neon Resonance
    {
        id: 'cast-1',
        name: 'Maya Lin',
        role: 'Eara (Lead)',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop',
        character: 'Protagonist',
    },
    {
        id: 'cast-2',
        name: 'Marcus Thorne',
        role: 'Kai',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
        character: 'Ally',
    },
    {
        id: 'cast-3',
        name: 'Elena Rosanova',
        role: 'The Architect',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop',
        character: 'Antagonist',
    },
    {
        id: 'cast-4',
        name: 'James Chen',
        role: 'Director Voss',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop',
        character: 'Mentor',
    },
];

export const reviewsList: Review[] = [
    {
        id: 'review-1',
        author: 'CyberJunkie89',
        authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop',
        rating: 5,
        text: 'Season 3 completely changes the game. The visuals are stunning, perfectly capturing the gritty feel. Maya Lin\'s performance is award-worthy. The twist in episode 2 had me on the edge of my seat!',
        createdAt: '2024-05-24T10:30:00Z',
        helpful: 234,
    },
    {
        id: 'review-2',
        author: 'SciFiEnthusiast',
        authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
        rating: 4,
        text: 'Solid continuation of the story. The pacing is a bit slow in the first episode, but it really picks up. World-building remains the strongest aspect of this series. Can\'t wait to binge the rest.',
        createdAt: '2024-05-20T14:15:00Z',
        helpful: 156,
    },
    {
        id: 'review-3',
        author: 'NeaTokyoQD',
        authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop',
        rating: 5,
        text: 'Absolutely immersive. The way they handle memory extraction concepts is both terrifying and beautiful. Soundtrack is phenomenal. This deserves more recognition globally. One of the best anime adaptations ever made.',
        createdAt: '2024-05-18T09:45:00Z',
        helpful: 412,
    },
    {
        id: 'review-4',
        author: 'AnimeDrama',
        authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop',
        rating: 4,
        text: 'The character development is top-tier. Each member of the team has a compelling arc. My only complaint is some dialogue feels forced at times, but overall exceptional storytelling.',
        createdAt: '2024-05-16T16:20:00Z',
        helpful: 198,
    },
    {
        id: 'review-5',
        author: 'CinematicVibes',
        authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop',
        rating: 5,
        text: 'Breathtaking cinematography. Every frame is a work of art. The director deserves recognition for the visual storytelling. This is cinema on a streaming platform.',
        createdAt: '2024-05-14T12:00:00Z',
        helpful: 347,
    },
    {
        id: 'review-6',
        author: 'PlotTwistHunter',
        authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
        rating: 4,
        text: 'Great series, but some plot points feel a bit predictable by episode 5. Still, the execution is so good that it doesn\'t matter. Highly recommend.',
        createdAt: '2024-05-12T08:30:00Z',
        helpful: 125,
    },
];
