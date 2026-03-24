import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#304ffe] p-[24px] md:p-[32px] lg:p-[40px] flex items-center justify-center overflow-hidden">
      <div id="main-scroll-container" className="relative w-full h-[calc(100vh-48px)] md:h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)] bg-[#0a0a0a] rounded-[24px] shadow-2xl overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory">
        <Navbar />
        <Hero />
      </div>
    </main>
  );
}
 