
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const About: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = gsap.utils.toArray('.reveal-section');
    sections.forEach((section: any) => {
      gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1.5,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "top 50%",
          scrub: 1
        }
      });
    });
  }, []);

  return (
    <div className="pt-32 pb-24 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <section className="min-h-[70vh] flex flex-col justify-center mb-32">
          <span className="text-rose-600 text-sm font-bold tracking-[0.5em] mb-4 block">OUR MISSION</span>
          <h1 className="text-6xl md:text-[10rem] cinematic-font leading-none mb-12 transform -translate-x-2">
            STORY <br /> ABOVE <br /> ALL.
          </h1>
          <p className="max-w-2xl text-2xl text-gray-400 font-light italic leading-relaxed">
            "We believe that every frame is a canvas, every sound a whisper, and every story a gateway to another reality."
          </p>
        </section>

        <div className="space-y-48">
          <section className="reveal-section grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl cinematic-font mb-8">BORN IN SHADOWS</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6 font-light">
                Founded in 2012 by a collective of visual artists and rogue filmmakers, Aesthetix Studios was born from a desire to return to the visceral, tactile nature of early cinema while embracing the infinite possibilities of the digital future.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                Our philosophy is simple: push the boundaries of technology to serve the heart of the narrative. We don't just make movies; we create experiences that linger in the mind long after the credits have faded to black.
              </p>
            </div>
            <div className="relative aspect-square">
               <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover filter grayscale brightness-75" />
               <div className="absolute -bottom-10 -right-10 w-64 h-64 border-4 border-rose-600/30 -z-10"></div>
            </div>
          </section>

          <section className="reveal-section flex flex-col items-center text-center">
            <h2 className="text-5xl cinematic-font mb-16 uppercase tracking-[0.2em]">Our Heritage</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
              {[
                { year: '2012', event: 'The Collective formed in London' },
                { year: '2018', event: 'First major feature "Silence" wins 4 Academy Awards' },
                { year: '2024', event: 'Launch of Aesthetix Global Streaming Platform' }
              ].map((item, i) => (
                <div key={i} className="p-12 bg-zinc-900 border border-white/5 relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 text-rose-600/20 text-6xl font-black cinematic-font">0{i+1}</div>
                  <h3 className="text-rose-600 text-3xl cinematic-font mb-4">{item.year}</h3>
                  <p className="text-gray-400 tracking-widest text-xs font-bold leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
