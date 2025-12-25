
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import CinematicButton from '../components/CinematicButton';
import MagneticButton from '../components/MagneticButton';

const Login: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-black">
      {/* Background with Ambient Glow */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1920" 
          className="w-full h-full object-cover opacity-20 grayscale" 
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-amber-600/5 rounded-full blur-[200px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-10 md:p-14 shadow-2xl rounded-sm">
          <div className="text-center mb-12">
            <span className="text-amber-500 text-[10px] font-black tracking-[0.5em] block mb-4 uppercase">Secure Access</span>
            <h1 className="text-4xl md:text-5xl cinematic-font text-white mb-2 tracking-tighter uppercase">Login</h1>
            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase mt-4">Welcome back to the studio archive.</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <div className="relative group">
                <label className="text-[9px] font-black tracking-[0.3em] text-zinc-600 uppercase mb-2 block">Identity (Email)</label>
                <div className="relative">
                  <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={16} />
                  <input 
                    type="email" 
                    placeholder="ENTER YOUR EMAIL"
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-8 outline-none text-xs tracking-widest font-bold focus:border-amber-500 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

              <div className="relative group">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[9px] font-black tracking-[0.3em] text-zinc-600 uppercase block">Secret (Password)</label>
                  <button className="text-[8px] font-black tracking-[0.2em] text-amber-500/50 hover:text-amber-500 uppercase transition-colors">Forgot Secret?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="ENTER YOUR PASSWORD"
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-8 outline-none text-xs tracking-widest font-bold focus:border-amber-500 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6">
              <MagneticButton className="w-full">
                <CinematicButton className="w-full py-6 text-[10px] font-black tracking-[0.5em] shadow-xl">
                  AUTHORIZE SESSION
                </CinematicButton>
              </MagneticButton>
            </div>
          </form>

          <div className="mt-12 text-center">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-1 bg-white/5"></div>
              <span className="text-[8px] font-black text-zinc-700 tracking-[0.3em] uppercase">External Connect</span>
              <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>

            <div className="flex justify-center gap-6 mb-12">
              <button className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all">
                <Chrome size={18} className="text-zinc-400" />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all">
                <Github size={18} className="text-zinc-400" />
              </button>
            </div>

            <p className="text-[10px] font-bold text-zinc-500 tracking-[0.2em] uppercase">
              New Investigator? {' '}
              <Link to="/register" className="text-amber-500 hover:text-amber-400 transition-colors ml-2">Register Identity</Link>
            </p>
          </div>
        </div>
        
        <div className="mt-12 opacity-10 flex flex-col items-center gap-4">
          <div className="w-[1px] h-12 bg-amber-500"></div>
          <p className="text-[8px] tracking-[0.5em] font-black uppercase text-zinc-500">Secure AES-256 Link</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
