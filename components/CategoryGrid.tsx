import React, { useEffect, useRef } from 'react';

const CategoryGrid: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-child').forEach((child, i) => {
              setTimeout(() => {
                child.classList.add('active');
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-cased-cream">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12 reveal-child reveal">
          <h2 className="font-serif text-5xl md:text-6xl text-cased-dark tracking-tight">
            Curated <span className="italic text-cased-vibrant">Categories</span>
          </h2>
          <a href="#" className="hidden md:block text-sm font-bold uppercase tracking-widest border-b-2 border-cased-dark pb-1 hover:text-cased-vibrant hover:border-cased-vibrant transition-colors">
            View All Collections
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large Item */}
          <div className="reveal-child reveal group md:col-span-8 min-h-[500px] relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow">
            <img 
              src="https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="The Tough Collection"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-serif text-4xl md:text-5xl mb-2">The Tough Series</h3>
              <p className="font-sans text-sm font-bold uppercase tracking-widest mb-4">Engineered for Impact</p>
              <button className="bg-white text-black px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-cased-vibrant hover:text-white transition-colors">
                Shop Tough
              </button>
            </div>
          </div>

          {/* Tall Item */}
          <div className="reveal-child reveal group md:col-span-4 min-h-[500px] relative rounded-3xl overflow-hidden bg-cased-green cursor-pointer shadow-sm hover:shadow-md transition-shadow">
             <img 
              src="https://images.unsplash.com/photo-1595512292232-d35df8488f6e?q=80&w=800&auto=format&fit=crop" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 mix-blend-overlay"
              alt="Eco Friendly"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-white z-10">
               <span className="font-bold text-xs uppercase tracking-widest border-2 border-white px-4 py-1 rounded-full mb-4">Best Seller</span>
               <h3 className="font-serif text-4xl mb-2">Eco-Shell</h3>
               <p className="opacity-90 mb-6 max-w-[200px]">100% Compostable. 0% Plastic. 100% Style.</p>
               <span className="underline decoration-2 underline-offset-4 font-bold text-sm uppercase tracking-widest group-hover:text-cased-vibrant transition-colors">Shop Green</span>
            </div>
          </div>
          
           {/* Wide Item - Banner */}
          <div className="reveal-child reveal group md:col-span-12 min-h-[300px] relative rounded-3xl overflow-hidden bg-cased-vibrant cursor-pointer shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-stretch">
             
             {/* Text Content */}
             <div className="flex-1 p-8 md:p-12 flex flex-col justify-center z-20 text-white">
                 <h3 className="font-serif text-5xl md:text-7xl mb-2 leading-none tracking-tight">Holiday Sale</h3>
                 <p className="font-sans text-lg md:text-xl font-medium mb-8 opacity-90">Up to 50% off selected styles.</p>
                 <div>
                    <button className="bg-cased-dark text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform shadow-lg border border-transparent hover:border-white/20">
                        Access Sale
                    </button>
                 </div>
             </div>

             {/* Image with Gradient Blend */}
             <div className="relative w-full md:w-3/5 h-64 md:h-auto">
                <img 
                    src="https://images.unsplash.com/photo-1570158501208-698513b610b5?q=80&w=1200&auto=format&fit=crop"
                    className="w-full h-full object-cover object-center"
                    alt="Sale"
                />
                {/* The Gradient Overlay - Blends the image into the orange background seamlessly */}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-cased-vibrant via-cased-vibrant/50 to-transparent z-10"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;