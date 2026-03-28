import React from 'react';
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-16 mt-auto">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-4">
        {/* Left Side: Brand and Links */}
        <div className="space-y-6 flex-1">
          <div className="flex items-center gap-2 text-white">
            <Zap size={24} className="text-orange-500 fill-current" />
            <span className="text-xl font-black tracking-tighter uppercase">K-Kicks</span>
          </div>
          <div>
            <a href="#" className="text-neutral-400 hover:text-orange-500 transition-colors font-medium">
              Chăm sóc khách hàng
            </a>
          </div>
        </div>

        {/* Right Side: Newsletter */}
        <div className="w-full md:w-96 max-w-md">
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Nhập email của bạn..." 
              className="flex-1 bg-neutral-800 border border-neutral-700 text-white px-4 py-3 rounded-md focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              required
            />
            <button 
              type="submit" 
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-md transition-colors whitespace-nowrap"
            >
              Đăng ký
            </button>
          </form>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-neutral-800 text-sm text-center text-neutral-500">
        <p>&copy; {new Date().getFullYear()} K-Kicks. All rights reserved.</p>
      </div>
    </footer>
  );
}
