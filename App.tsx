
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import WorkGallery from './components/WorkGallery';
import PlansSection from './components/PlansSection';
import Footer from './components/Footer';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] z-[9999] flex flex-col items-center justify-center gap-12">
        <Logo size={200} className="animate-pulse" />
        <div className="relative w-80 h-1.5 overflow-hidden bg-white/10">
           <div className="absolute top-0 left-0 h-full bg-rose-600 animate-[loading_1.5s_ease-in-out_infinite]" />
        </div>
        <div className="flex items-center gap-4">
          <span className="font-bebas text-7xl tracking-tighter text-white">OreoX</span>
          <span className="font-bebas text-7xl tracking-tighter text-white/10">STUDIO</span>
        </div>
        <style>{`
          @keyframes loading {
            0% { left: -100%; width: 50%; }
            50% { left: 0%; width: 80%; }
            100% { left: 100%; width: 50%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-rose-600 selection:text-white">
      {/* Cinematic Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[80] opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      
      <Header />
      <Hero />
      <AboutSection />
      
      <WorkGallery />
      
      {/* Banner - Massive scrolling marquee */}
      <div className="relative py-20 bg-rose-600 overflow-hidden flex items-center group -rotate-1 scale-105 origin-center">
         <div className="flex whitespace-nowrap animate-[scroll_25s_linear_infinite]">
            {[1,2,3,4].map(i => (
              <h2 key={i} className="text-[20vh] font-bebas text-white/90 mr-20 leading-none flex items-center select-none uppercase">
                 OreoXstudio <span className="mx-12 text-black/20">/</span> VISUAL DOMINANCE <span className="mx-12 text-black/20">/</span> KARAN EDITS <span className="mx-12 text-black/20">/</span>
              </h2>
            ))}
         </div>
         <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
         `}</style>
      </div>

      <PlansSection />

      {/* Final Contact Section - Massive Scale */}
      <section className="py-60 bg-white flex flex-col items-center justify-center text-center px-8 overflow-hidden relative">
         <div className="absolute inset-0 bg-black opacity-0 hover:opacity-10 transition-opacity duration-1000 pointer-events-none"></div>
         <p className="text-black/40 text-[14px] font-black tracking-[0.8em] mb-10 uppercase animate-bounce">Ready to collaborate?</p>
         <h2 className="text-black text-8xl md:text-[18rem] font-bebas tracking-tighter leading-none mb-20 uppercase">
            LET'S <span className="text-rose-600">CUT</span>
         </h2>
         <a 
            href="mailto:contact@oreoxstudio.com" 
            className="group relative inline-flex items-center justify-center px-32 py-12 bg-black text-white font-bebas text-5xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.3)] transition-all hover:scale-110 active:scale-95"
         >
            <span className="relative z-10 tracking-[0.1em]">HIRE THE EDITOR</span>
            <div className="absolute inset-0 bg-rose-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out"></div>
         </a>
      </section>

      <Footer />
    </main>
  );
};

export default App;
