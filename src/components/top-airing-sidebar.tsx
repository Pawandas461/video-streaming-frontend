'use client';

interface TopAiringShow {
    id: number;
    title: string;
    progress: string;
    rank: number;
    image: string;
}

const topAiringShows: TopAiringShow[] = [
    {
        id: 1,
        title: 'Cyber City Drift',
        progress: 'Ep 12 / 24',
        rank: 1,
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDikjC-xlWe3UWFvHSjcLgl7bFXLfPW-3teeLAzN_9VVAt-olugi57SxuzvxJWz33-kJAW-KsjMrPeseLEIWRAmL2p0yya2FQfKJGoeD8O5R3cn_NIHLeOCy-gQwaQX1q4cJrbBuSbOF-trjqH-VUPj37Uvu2hLTkwcLoS1ezsimNN8zH9encBbQk1TlmPGlWC0i9nx53ZkD3g9mq11qdtUvBv7w-hcB5bs6mpLRQgtTp9xmbiaH0zvR4Svs8SlBUd3o9qRijq1wDk',
    },
    {
        id: 2,
        title: 'The Last Realm',
        progress: 'Ep 08 / 12',
        rank: 2,
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuABAMIgijh24kAVF6S0rYhWoDu_BsHYBvR4WlxR2Jq87o55al869oVfGq3OCyiJdiPugVzlDUjiP9G68zXUfjaqysgpfpfCUxhueiZfur6VOCtykFEfkiH4hq_C31I-jMV_6ID4NKqb5gumRGMuXF8XMu458jV_qTFMH0aVKunQqNufjvcK9XIVuXfOtuhIRvnGJSIliwE7VMtXAZzLluOwtEHlk83nT30PShrQspIseUc7JXcrcqNQzM5Ebl-jd-0G8PzeGbRF0Bg',
    },
    {
        id: 3,
        title: 'Mountain High',
        progress: 'Movie',
        rank: 3,
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAdgEYD966iTp6tEDYwW7jFDVhq8sab6GSEvi3ZoZCOLLSPcU9nNo5N6vumrXBnw6c1v5a4olWQFAgSuEkXMRVAXP10sTCLL3mbekwKe8-MNdEZ2xQXpH0-qYbS28IhC2yJFT0v2_c5l3Hj-rpfCHImqO_okXHIoK1FCeHmyPia1uAex3aPzx2SYlEly2IapzVoRz8uq3mvgYo6hA-jdwt3joY8WFtZ4XdUa31SLGtUIylVSSOSfw4XlS1ipaL-dcPBnQXG9mX4Src',
    },
];

export function TopAiringSidebar() {
    return (
        <div className="bg-surface-elevated rounded-2xl p-6 border border-surface-variant">
            <h3 className="font-title-lg text-title-lg text-primary border-b border-surface-variant pb-4 mb-4">Top Airing</h3>
            <div className="flex flex-col gap-4">
                {topAiringShows.map((show) => (
                    <a key={show.id} className="flex gap-4 group items-center" href="#">
                        <div className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-high">
                            <img
                                alt={show.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                                src={show.image}
                            />
                        </div>
                        <div className="flex-grow min-w-0">
                            <h4 className="font-label-md text-[15px] font-bold text-on-surface group-hover:text-primary truncate">
                                {show.title}
                            </h4>
                            <p className="font-label-sm text-[11px] text-on-surface-variant mt-1">{show.progress}</p>
                        </div>
                        <span className={`text-primary font-bold font-title-lg ${show.rank > 1 ? 'text-on-surface-variant' : ''}`}>
                            #{show.rank}
                        </span>
                    </a>
                ))}
            </div>
            <button className="w-full mt-6 py-2 border border-outline-variant text-secondary rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-colors">
                View Complete List
            </button>
        </div>
    );
}
