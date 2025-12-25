
import React from 'react';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import CinematicButton from '../components/CinematicButton';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <span className="text-rose-600 text-xs font-bold tracking-[0.5em] block mb-4 uppercase">GET IN TOUCH</span>
            <h1 className="text-6xl md:text-8xl cinematic-font mb-12">CONTACT</h1>
            
            <p className="text-xl text-gray-400 font-light mb-12 max-w-md">
              HAVE A VISION YOU'D LIKE TO REALIZE? WE'RE ALWAYS LOOKING FOR COLLABORATORS, ARTISTS, AND STORIES THAT NEED TO BE TOLD.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group cursor-none clickable">
                <div className="w-12 h-12 rounded-full bg-rose-600/10 flex items-center justify-center group-hover:bg-rose-600 transition-colors">
                  <MapPin size={20} className="text-rose-600 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black tracking-widest text-gray-500 mb-1">STUDIO LOCATION</h4>
                  <p className="font-medium tracking-wider">77 WARDOUR STREET, LONDON, UK</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-none clickable">
                <div className="w-12 h-12 rounded-full bg-rose-600/10 flex items-center justify-center group-hover:bg-rose-600 transition-colors">
                  <Mail size={20} className="text-rose-600 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black tracking-widest text-gray-500 mb-1">EMAIL US</h4>
                  <p className="font-medium tracking-wider">HELLO@AESTHETIX.STUDIOS</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group cursor-none clickable">
                <div className="w-12 h-12 rounded-full bg-rose-600/10 flex items-center justify-center group-hover:bg-rose-600 transition-colors">
                  <Phone size={20} className="text-rose-600 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-[10px] font-black tracking-widest text-gray-500 mb-1">CALL DIRECT</h4>
                  <p className="font-medium tracking-wider">+44 (0) 20 7946 0958</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900/30 p-12 border border-white/5 backdrop-blur-sm">
            <form className="space-y-10" onSubmit={e => e.preventDefault()}>
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="FULL NAME"
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-sm tracking-widest font-bold focus:border-rose-600 transition-all placeholder:text-gray-700"
                />
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS"
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-sm tracking-widest font-bold focus:border-rose-600 transition-all placeholder:text-gray-700"
                />
              </div>

              <div className="relative group">
                <select className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-sm tracking-widest font-bold focus:border-rose-600 transition-all text-gray-400">
                  <option className="bg-black">INQUIRY TYPE</option>
                  <option className="bg-black">COLLABORATION</option>
                  <option className="bg-black">PRESS</option>
                  <option className="bg-black">CAREERS</option>
                </select>
              </div>

              <div className="relative group">
                <textarea 
                  rows={4}
                  placeholder="YOUR VISION"
                  className="w-full bg-transparent border-b border-white/20 py-4 outline-none text-sm tracking-widest font-bold focus:border-rose-600 transition-all placeholder:text-gray-700 resize-none"
                ></textarea>
              </div>

              <CinematicButton className="w-full py-5">
                <div className="flex items-center justify-center gap-3">
                  SEND MESSAGE <Send size={16} />
                </div>
              </CinematicButton>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
