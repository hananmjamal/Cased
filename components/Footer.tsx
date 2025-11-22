import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cased-cream pt-20 pb-10 px-6 border-t border-cased-dark">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Massive Title */}
        <div className="mb-20">
            <h2 className="font-serif text-[12vw] leading-[0.8] text-cased-dark text-center md:text-left">
                CASED<span className="text-cased-vibrant">.</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-gray-200 pt-12">
            
            <div className="md:col-span-4">
                <p className="text-xl font-medium mb-8 max-w-md">
                    Creating better things in a better way. Join the movement towards a plastic-free future.
                </p>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        placeholder="email@address.com" 
                        className="bg-transparent border-b border-cased-dark py-2 px-0 w-full focus:outline-none placeholder:text-gray-400"
                    />
                    <button className="font-bold text-sm uppercase tracking-widest border-b border-cased-dark hover:text-cased-vibrant hover:border-cased-vibrant transition-colors">
                        Join
                    </button>
                </div>
            </div>

            <div className="md:col-span-2 md:col-start-7">
                <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-gray-400">Shop</h4>
                <ul className="space-y-4 font-serif text-xl">
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">iPhone</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Samsung</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Pixel</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Accessories</a></li>
                </ul>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-gray-400">Company</h4>
                <ul className="space-y-4 font-serif text-xl">
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">About</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Sustainability</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-cased-vibrant transition-colors">Contact</a></li>
                </ul>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-gray-400">Social</h4>
                 <ul className="space-y-4 font-serif text-xl">
                    <li><a href="#" className="flex items-center gap-1 hover:text-cased-vibrant transition-colors">Instagram <ArrowUpRight className="w-4 h-4" /></a></li>
                    <li><a href="#" className="flex items-center gap-1 hover:text-cased-vibrant transition-colors">TikTok <ArrowUpRight className="w-4 h-4" /></a></li>
                    <li><a href="#" className="flex items-center gap-1 hover:text-cased-vibrant transition-colors">LinkedIn <ArrowUpRight className="w-4 h-4" /></a></li>
                </ul>
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-20 pt-8 text-xs font-bold uppercase tracking-widest text-gray-400">
            <p>© 2024 Cased. Inc.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-cased-dark">Privacy</a>
                <a href="#" className="hover:text-cased-dark">Terms</a>
                <a href="#" className="hover:text-cased-dark">Sitemap</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;