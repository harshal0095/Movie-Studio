
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Link to="/" className="text-3xl font-black cinematic-font tracking-tighter mb-6 block">
              <span className="text-white">AESTHETIX</span>
              <span className="text-rose-600">.</span>
            </Link>
            <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs">
              Defining the future of cinematic storytelling through visual excellence and narrative innovation.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] text-white mb-8">NAVIGATION</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest text-gray-500">
              <li><Link to="/movies" className="hover:text-rose-600 transition-colors">MOVIES</Link></li>
              <li><Link to="/genres" className="hover:text-rose-600 transition-colors">GENRES</Link></li>
              <li><Link to="/gallery" className="hover:text-rose-600 transition-colors">GALLERY</Link></li>
              <li><Link to="/about" className="hover:text-rose-600 transition-colors">ABOUT US</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] text-white mb-8">LEGAL</h4>
            <ul className="space-y-4 text-xs font-bold tracking-widest text-gray-500">
              <li className="hover:text-rose-600 cursor-pointer transition-colors">PRIVACY POLICY</li>
              <li className="hover:text-rose-600 cursor-pointer transition-colors">TERMS OF SERVICE</li>
              <li className="hover:text-rose-600 cursor-pointer transition-colors">COOKIE POLICY</li>
              <li className="hover:text-rose-600 cursor-pointer transition-colors">LICENSING</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] text-white mb-8">CONNECT</h4>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-rose-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-rose-600 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-rose-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-rose-600 transition-colors"><Youtube size={20} /></a>
            </div>
            <div className="mt-8">
              <h5 className="text-[9px] font-black tracking-[0.3em] text-gray-600 mb-2 uppercase">Newsletter</h5>
              <div className="flex border-b border-white/20 pb-2">
                <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent outline-none text-[10px] w-full" />
                <button className="text-white hover:text-rose-600 transition-colors">JOIN</button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5">
          <p className="text-[10px] font-bold tracking-[0.3em] text-gray-700 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AESTHETIX STUDIOS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold tracking-[0.3em] text-gray-800">
            <span>DESIGNED BY THE VOID</span>
            <span>POWERED BY CINEMA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
