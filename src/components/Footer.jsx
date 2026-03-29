import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-primary/20 ext-white py-12 mt-12 relative overflow-hidden font-mono">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-display font-black tracking-widest text-white flex items-center gap-2">
            <span className="text-primary animate-pulse">///</span> NEXUS_CORE
          </h3>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
            Leading provider of unregulated cybernetic interfaces and military-grade aerial drones.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-primary text-xs uppercase tracking-[0.2em] mb-4 border-b border-gray-800 pb-2 inline-block">Direct_Links</h4>
          <div className="flex flex-col space-y-2 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Hardware Catalog</a>
            <a href="#" className="hover:text-white transition-colors">Installation Centers</a>
            <a href="#" className="hover:text-white transition-colors">Corporate Manifesto</a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-secondary text-xs uppercase tracking-[0.2em] mb-4 border-b border-gray-800 pb-2 inline-block">Support</h4>
          <div className="flex flex-col space-y-2 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Reject Implants</a>
            <a href="#" className="hover:text-white transition-colors">Software Patches</a>
            <a href="#" className="hover:text-white transition-colors">Neural Sync Issues</a>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-accent text-xs uppercase tracking-[0.2em] mb-4 border-b border-gray-800 pb-2 inline-block">Encrypted_Comms</h4>
          <p className="text-sm text-gray-400">Subscribe for classified product drops.</p>
          <div className="flex">
            <input type="text" placeholder="Enter Neuro-ID..." className="bg-panel border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:border-accent w-full text-white placeholder-gray-600" />
            <button className="bg-accent text-dark-bg px-4 font-bold hover:bg-white transition-colors">{'>'}</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>&copy; 2077 NEXUS CORPORATION. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0 uppercase tracking-widest">
          <span>Sys_Status: <span className="text-neon-green">Online</span></span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Ping: 12ms</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
