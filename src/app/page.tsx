import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/hero';
import { ContinueWatching } from '@/components/continue-watching';
import { TrendingSection } from '@/components/trending-section';
import { IndianBlockbustersSection } from '@/components/blockbusters-section';
import { RecentUploadsSection } from '@/components/recent-uploads-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-body-md">
      <Navbar />
      <main className="flex-grow pt-0 pb-20">
        <Hero />
        <div className="max-w-container-max mx-auto px-margin-desktop mt-12 flex flex-col gap-12">
          <ContinueWatching />
          <RecentUploadsSection />
          <TrendingSection />
          <IndianBlockbustersSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
