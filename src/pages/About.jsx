import React from 'react';

const About = () => {
  return (
    <div className="bg-dark-bg text-white font-mono min-h-screen">
      {/* Header Section */}
      <div className="relative py-32 overflow-hidden border-b border-primary/20 bg-dark-bg">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-screen" />
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-bg" />
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-widest uppercase mb-6 drop-shadow-[0_0_20px_rgba(0,240,255,0.3)] text-white">
              ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">NEXUS</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-400 border-l border-r border-primary/50 px-6 font-light uppercase tracking-widest">
              "We provide the tools to break the chains of baseline biology."
            </p>
         </div>
      </div>

      <div className="container mx-auto px-6 max-w-4xl py-20 space-y-24">
        {/* Origin */}
        <section className="relative">
          <div className="absolute -left-12 top-0 h-full w-1 bg-gradient-to-b from-primary via-secondary to-transparent hidden md:block"></div>
          
          <h2 className="text-2xl font-display font-bold uppercase tracking-[0.2em] mb-8 flex items-center gap-4 text-primary">
            <span className="bg-primary/20 border border-primary text-primary px-2 font-mono text-xs hidden sm:block">LOG_01</span>
            Origin_Point
          </h2>
          <div className="space-y-6 text-gray-400 leading-relaxed font-light text-sm tracking-wide">
            <p className="bg-panel border border-gray-800 p-6 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              Founded in 2074 within the subterranean levels of Sector 4, <strong className="text-white">NEXUS</strong> emerged from a collective of rogue bio-engineers and exiled military AI specialists. We saw a world dominated by mega-corporations that restricted advanced cyberware to the elite, forcing the rest of humanity into obsolescence.
            </p>
            <p className="p-6 border-l-2 border-dashed border-gray-700">
              Our mission is simple: Democratize human evolution. The physical body is no longer a limit; it is a canvas. We source, modify, and distribute high-grade cybernetic implants, neurolinks, and combat-ready drones to anyone with the credits and the nerve to install them.
            </p>
          </div>
        </section>

        {/* Vision */}
        <section className="relative">
          <div className="absolute -right-12 top-0 h-full w-1 bg-gradient-to-b from-accent via-secondary to-transparent hidden md:block"></div>
          
          <h2 className="text-2xl font-display font-bold uppercase tracking-[0.2em] mb-8 flex items-center justify-end gap-4 text-accent text-right">
            Directive_Alpha
            <span className="bg-accent/20 border border-accent text-accent px-2 font-mono text-xs hidden sm:block">LOG_02</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-panel p-8 border hover:border-accent hover:shadow-[0_0_20px_rgba(255,0,60,0.15)] transition-all relative group overflow-hidden border-gray-800">
              <div className="absolute -right-10 -top-10 text-9xl text-accent/5 font-display group-hover:scale-110 transition-transform">01</div>
              <h3 className="text-xl font-display font-bold text-white mb-4 uppercase tracking-wider relative z-10">Unregulated Access</h3>
              <p className="text-gray-500 text-xs leading-relaxed uppercase tracking-widest relative z-10">We believe cortical modifications should not require corporate approval. Our hardware bypasses all known firmware locks.</p>
            </div>
            
            <div className="bg-panel p-8 border hover:border-primary hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all relative group overflow-hidden border-gray-800">
              <div className="absolute -right-10 -top-10 text-9xl text-primary/5 font-display group-hover:scale-110 transition-transform">02</div>
              <h3 className="text-xl font-display font-bold text-white mb-4 uppercase tracking-wider relative z-10">Absolute Discretion</h3>
              <p className="text-gray-500 text-xs leading-relaxed uppercase tracking-widest relative z-10">Every transaction is quantum encrypted. Our delivery drones utilize active optical camouflage. We leave no digital footprint.</p>
            </div>
          </div>
        </section>

        {/* Closing */}
        <div className="text-center pt-20 border-t border-gray-800">
          <div className="inline-block p-1 border-2 border-primary bg-primary/10">
            <span className="block border border-primary px-8 py-4 font-display font-bold uppercase tracking-[0.3em] text-white">
              Upgrade <span className="text-primary italic">or</span> Obsolete.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
