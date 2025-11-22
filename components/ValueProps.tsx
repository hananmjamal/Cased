import React from 'react';
import { Leaf, ShieldCheck, RefreshCcw, Star } from 'lucide-react';

const ValueProps: React.FC = () => {
  return (
    <section className="bg-cased-dark text-white py-24 overflow-hidden">
      
      {/* Rolling Marquee */}
      <div className="flex whitespace-nowrap overflow-hidden mb-20 opacity-20">
        <div className="animate-[scroll_20s_linear_infinite] flex gap-8 items-center">
             {[...Array(10)].map((_, i) => (
                 <React.Fragment key={i}>
                     <span className="text-8xl font-bold uppercase italic font-serif">Sustainable</span>
                     <Star className="w-12 h-12" />
                     <span className="text-8xl font-bold uppercase">Protection</span>
                     <Star className="w-12 h-12" />
                 </React.Fragment>
             ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="group hover:-translate-y-2 transition-transform duration-500">
          <div className="w-20 h-20 rounded-2xl bg-cased-green/20 flex items-center justify-center mb-8 group-hover:bg-cased-green transition-colors">
            <Leaf className="w-10 h-10 text-cased-green group-hover:text-white transition-colors" />
          </div>
          <h3 className="font-serif text-3xl mb-4">Plant-Based.</h3>
          <p className="text-gray-400 leading-relaxed">
            We replaced petroleum-based plastics with natural alternatives like wheat straw and cactus leather. Feels better, does better.
          </p>
        </div>

        <div className="group hover:-translate-y-2 transition-transform duration-500">
          <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-cased-dark transition-colors">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h3 className="font-serif text-3xl mb-4">Drop Tested.</h3>
          <p className="text-gray-400 leading-relaxed">
            Eco-friendly doesn't mean fragile. Engineered with impact-absorbing air pockets to survive 10ft drops.
          </p>
        </div>

        <div className="group hover:-translate-y-2 transition-transform duration-500">
           <div className="w-20 h-20 rounded-2xl bg-cased-brown/20 flex items-center justify-center mb-8 group-hover:bg-cased-brown transition-colors">
            <RefreshCcw className="w-10 h-10 text-cased-brown group-hover:text-white transition-colors" />
          </div>
          <h3 className="font-serif text-3xl mb-4">Full Circle.</h3>
          <p className="text-gray-400 leading-relaxed">
            When you're done with your case, send it back. We'll compost it or recycle it into new gear. Zero waste.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ValueProps;