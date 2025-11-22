import React, { useRef } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Product } from '../types';

// Products mapped from user's request
const products: Product[] = [
  { 
    id: '1', 
    name: 'Golden Peony', 
    price: 48, 
    category: 'iPhone', 
    image: 'https://images.unsplash.com/photo-1603114454368-320c982724b5?q=80&w=1000&auto=format&fit=crop', // White/Gold line art placeholder
    tag: 'New Arrival'
  },
  { 
    id: '2', 
    name: 'Midnight Flora', 
    price: 52, 
    category: 'iPhone', 
    image: 'https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?q=80&w=1000&auto=format&fit=crop', // Blue intricate floral placeholder
    originalPrice: 65
  },
  { 
    id: '3', 
    name: 'Autumn Bloom', 
    price: 45, 
    category: 'Samsung', 
    image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=80&w=1000&auto=format&fit=crop', // Dark moody floral placeholder
  },
  { 
    id: '4', 
    name: 'Literary Garden', 
    price: 55, 
    category: 'iPhone', 
    image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=1000&auto=format&fit=crop', // Bookshelf spine placeholder
    tag: 'Viral'
  },
  { 
    id: '5', 
    name: 'Nap Time', 
    price: 42, 
    category: 'Pixel', 
    image: 'https://images.unsplash.com/photo-1586191582146-0e923e2bb115?q=80&w=1000&auto=format&fit=crop', // Kitten in flower placeholder
  },
  { 
    id: '6', 
    name: 'Party Mix', 
    price: 38, 
    category: 'Accessories', 
    image: 'https://images.unsplash.com/photo-1531324234255-48cfba558f83?q=80&w=1000&auto=format&fit=crop', // Sticker collage placeholder
    tag: 'Trending'
  },
];

const ProductShowcase: React.FC = () => {
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10; // Invert for natural feel
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
                <h4 className="text-cased-vibrant font-bold uppercase tracking-widest text-sm mb-4">This Week's Drops</h4>
                <h2 className="font-serif text-5xl md:text-7xl text-cased-dark leading-tight">
                    Fresh from <br/> the <span className="italic">Studio.</span>
                </h2>
            </div>
            
            <div className="flex gap-4 mt-8 md:mt-0">
                <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
                <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* Product Grid/Carousel */}
        <div className="flex overflow-x-auto gap-8 pb-20 px-2 no-scrollbar snap-x snap-mandatory">
          {products.map((product) => (
            <div 
                key={product.id} 
                className="min-w-[300px] md:min-w-[400px] snap-start perspective-1000"
            >
              <div 
                className="relative group bg-[#F5F5F5] rounded-[2rem] aspect-[3/4] mb-6 cursor-pointer transition-all duration-200 ease-out preserve-3d shadow-lg"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ transition: 'transform 0.1s ease-out' }}
              >
                {/* Floating Tag */}
                {product.tag && (
                  <div className="absolute top-6 left-6 z-20 bg-cased-vibrant text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-xl translate-z-10">
                    {product.tag}
                  </div>
                )}

                {/* Image */}
                <div className="absolute inset-4 rounded-[1.5rem] overflow-hidden bg-white translate-z-0">
                    <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </div>
                
                {/* Quick Add Overlay */}
                <button className="absolute bottom-8 right-8 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-cased-dark hover:text-white z-20">
                    <Plus className="w-6 h-6" />
                </button>
              </div>

              <div className="px-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-2xl text-cased-dark mb-1 cursor-pointer hover:text-cased-vibrant transition-colors">{product.name}</h3>
                    <div className="flex flex-col items-end">
                        <span className={`font-bold text-lg ${product.originalPrice ? 'text-cased-vibrant' : 'text-cased-dark'}`}>
                        ${product.price}
                        </span>
                        {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                        )}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm font-medium">{product.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;