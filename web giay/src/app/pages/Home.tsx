import React from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "K-Kicks Air",
    category: "Giày Chạy Bộ",
    price: "1.500.000 VNĐ",
    image: "https://images.unsplash.com/photo-1614594678451-41c1bf1ba45e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZSUyMGlzb2xhdGVkfGVufDF8fHx8MTc3MzQ2NDA5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8
  },
  {
    id: 2,
    name: "Urban Sole",
    category: "Thời Trang Đi Phố",
    price: "1.250.000 VNĐ",
    image: "https://images.unsplash.com/photo-1751624310855-b7c7fcca17ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc2hvZSUyMHNuZWFrZXJ8ZW58MXx8fHwxNzczNTM5MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9
  },
  {
    id: 3,
    name: "Court Dominator X",
    category: "Giày Thể Thao",
    price: "2.100.000 VNĐ",
    image: "https://images.unsplash.com/photo-1728724794795-681832a6afd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGUlMjBzbmVha2VyJTIwY2xlYW58ZW58MXx8fHwxNzczNTM5MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6
  },
  {
    id: 4,
    name: "Neon Sprint V2",
    category: "Giày Chạy Bộ",
    price: "1.350.000 VNĐ",
    image: "https://images.unsplash.com/photo-1739132268718-53d64165d29a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHNob2UlMjBicmlnaHR8ZW58MXx8fHwxNzczNTM5MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7
  }
];

const CATEGORIES = [
  {
    id: 'c1',
    name: "Giày Chạy Bộ",
    image: "https://images.unsplash.com/photo-1746155885492-d62fc6e562dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBydW5uaW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzM0NjYzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 'c2',
    name: "Thời Trang Đi Phố",
    image: "https://images.unsplash.com/photo-1632979511708-0a5a8b4eb0fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwZmFzaGlvbiUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NzM1MzkxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    id: 'c3',
    name: "Giày Thể Thao",
    image: "https://images.unsplash.com/photo-1762025930827-9f1dda45aff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwcGxheWVyJTIwYWN0aW9ufGVufDF8fHx8MTc3MzQ1NDcwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function Home() {
  return (
    <main className="flex-1 w-full bg-white">
      <Hero />
      <FeaturedProducts />
      <Categories />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center bg-neutral-100 overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1577655197898-da78ff8bed68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzcG9ydHklMjBzbmVha2VyJTIwaGlnaCUyMHF1YWxpdHl8ZW58MXx8fHwxNzczNTM5MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Modern Sporty Sneaker" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/90 via-neutral-900/60 to-transparent"></div>
      </div>

      <div className="container relative mx-auto px-4 z-10 text-white">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            Bứt phá mọi <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">giới hạn</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg font-light leading-relaxed">
            Khám phá bộ sưu tập mới nhất với thiết kế tối ưu cho mọi chuyển động.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/30">
              Mua ngay <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900 tracking-tight mb-2">Sản phẩm nổi bật</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col cursor-pointer">
              <div className="relative aspect-square bg-neutral-100 rounded-2xl overflow-hidden mb-4 p-6 flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                />
                
                <div className="absolute inset-0 bg-neutral-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                  <button className="w-full bg-neutral-900 hover:bg-orange-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-300">
                    <ShoppingBag size={18} /> Thêm vào giỏ
                  </button>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-neutral-500 font-medium mb-1">{product.category}</p>
                  <h3 className="font-bold text-neutral-900 text-lg group-hover:text-orange-500 transition-colors">{product.name}</h3>
                </div>
                <div className="text-right whitespace-nowrap">
                  <p className="font-black text-neutral-900 text-lg">{product.price}</p>
                  <div className="flex items-center justify-end gap-1 mt-1 text-neutral-500 text-xs font-medium">
                    <Star size={12} className="fill-orange-400 text-orange-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="py-24 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="relative h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 flex items-end justify-between">
                <div>
                  <h3 className="text-white text-3xl font-black">{cat.name}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                  <ArrowRight size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
