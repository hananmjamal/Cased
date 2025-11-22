import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (titleRef.current) observer.observe(titleRef.current);
    
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#FDFBF7] text-cased-dark">
      {/* Subtle Background Elements - Abstract soft blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[#E5E0D8] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#f2e6d8] rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] bg-[#fae8e0] rounded-full mix-blend-multiply filter blur-[80px] opacity-50 animate-blob animation-delay-4000"></div>

      {/* Noise Texture Overlay for paper feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto flex flex-col items-center">
        
        <h1 
            ref={titleRef}
            className="reveal font-serif text-[15vw] md:text-[10rem] lg:text-[12rem] font-medium tracking-tighter mb-12 leading-[0.8] text-cased-dark"
        >
            CASE YOUR <br/> <span className="italic text-cased-vibrant font-light">WORLD.</span>
        </h1>

        <div className="flex flex-col sm:flex-row gap-6 animate-[fadeUp_0.8s_0.6s_ease-out_forwards] opacity-0 translate-y-10 mb-10">
          <button className="bg-cased-dark text-white font-bold text-sm uppercase tracking-widest px-10 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-xl hover:shadow-2xl">
            Shop Now
          </button>
          <button className="bg-white border border-gray-200 text-cased-dark font-bold text-sm uppercase tracking-widest px-10 py-4 rounded-full hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md">
            Discover
          </button>
        </div>

        {/* Scroll Arrow */}
        <div 
            className="animate-bounce cursor-pointer mt-8 hover:text-cased-vibrant transition-colors"
            onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}
        >
           <ArrowDown className="w-10 h-10 text-cased-dark" />
        </div>
      </div>
    </section>
  );
};

export default Hero;