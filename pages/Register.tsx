
import React from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import CinematicButton from '../components/CinematicButton';
import MagneticButton from '../components/MagneticButton';

const Register: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-black">
      {/* Background with Ambient Glow */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1920" 
          className="w-full h-full object-cover opacity-20 grayscale" 
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-amber-600/5 rounded-full blur-[200px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-10 md:p-14 shadow-2xl rounded-sm">
          <div className="text-center mb-12">
            <span className="text-amber-500 text-[10px] font-black tracking-[0.5em] block mb-4 uppercase">New Enrollment</span>
            <h1 className="text-4xl md:text-5xl cinematic-font text-white mb-2 tracking-tighter uppercase">Join Us</h1>
            <p className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase mt-4">Create your identity for the multiverse.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <div className="relative group">
                <label className="text-[9px] font-black tracking-[0.3em] text-zinc-600 uppercase mb-2 block">Callsign (Full Name)</label>
                <div className="relative">
                  <User className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={16} />
                  <input 
                    type="text" 
                    placeholder="ENTER YOUR NAME"
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-8 outline-none text-xs tracking-widest font-bold focus:border-amber-500 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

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
                <label className="text-[9px] font-black tracking-[0.3em] text-zinc-600 uppercase mb-2 block">Secret (Password)</label>
                <div className="relative">
                  <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="CREATE A PASSWORD"
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-8 outline-none text-xs tracking-widest font-bold focus:border-amber-500 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-[9px] font-black tracking-[0.3em] text-zinc-600 uppercase mb-2 block">Confirm Secret</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-0 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-amber-500 transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="RE-ENTER PASSWORD"
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-8 outline-none text-xs tracking-widest font-bold focus:border-amber-500 transition-all placeholder:text-zinc-800"
                  />
                </div>
              </div>
            </div>

            <div className="pt-8">
              <MagneticButton className="w-full">
                <CinematicButton className="w-full py-6 text-[10px] font-black tracking-[0.5em] shadow-xl">
                  INITIALIZE ACCOUNT
                </CinematicButton>
              </MagneticButton>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="text-[10px] font-bold text-zinc-500 tracking-[0.2em] uppercase">
              Already Enrolled? {' '}
              <Link to="/login" className="text-amber-500 hover:text-amber-400 transition-colors ml-2">Login Identity</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
