import React from 'react';
import { Search, User, ShoppingCart, Zap } from 'lucide-react';
import { Link } from 'react-router';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-neutral-100 shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-orange-500 text-white p-2 rounded-lg group-hover:bg-orange-600 transition-colors">
            <Zap size={24} className="fill-current" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">K-Kicks</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold hover:text-orange-500 transition-colors">Trang chủ</Link>
          <Link to="/" className="text-sm font-semibold hover:text-orange-500 transition-colors">Giày Nam</Link>
          <Link to="/" className="text-sm font-semibold hover:text-orange-500 transition-colors">Giày Nữ</Link>
          <Link to="/" className="text-sm font-semibold hover:text-orange-500 transition-colors">Phụ kiện</Link>
          <Link to="/" className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors">Khuyến mãi</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button className="text-neutral-600 hover:text-orange-500 transition-colors" aria-label="Search">
            <Search size={22} />
          </button>
          <button className="text-neutral-600 hover:text-orange-500 transition-colors" aria-label="User Profile">
            <User size={22} />
          </button>
          <button className="text-neutral-600 hover:text-orange-500 transition-colors relative" aria-label="Shopping Cart">
            <ShoppingCart size={22} />
            <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-white">2</span>
          </button>
        </div>
      </div>
    </header>
  );
}
