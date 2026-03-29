import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('[SYSTEM_UPLINK] Message encrypted and sent. Await response via sub-channels.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-dark-bg min-h-screen text-white font-mono py-24 pb-32">
       <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent mb-4">
              SECURE_COMMS
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto uppercase tracking-widest text-xs border border-gray-800 px-4 py-2 inline-block bg-panel/50">
              Establish a direct, encrypted link to NEXUS operators.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Intel Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-panel border-t-2 border-primary p-8 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <h3 className="text-xl font-display font-bold uppercase tracking-widest text-white mb-6 border-b border-gray-800 pb-2">
                  Drop_Points
                </h3>
                <ul className="space-y-6 mt-4">
                  <div className="flex gap-4 items-start group">
                    <div className="w-8 h-8 rounded-none border border-primary text-primary flex items-center justify-center font-display group-hover:bg-primary group-hover:text-dark-bg transition-colors">
                      LOC
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Neo-Tokyo Hub</h4>
                      <p className="text-gray-500 text-xs leading-relaxed uppercase">Sector 4, Underground Level 9<br/>Terminal B</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start group">
                    <div className="w-8 h-8 rounded-none border border-accent text-accent flex items-center justify-center font-display group-hover:bg-accent group-hover:text-dark-bg transition-colors">
                      NET
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-1">Encrypted_Ping</h4>
                      <p className="text-gray-500 text-xs leading-relaxed uppercase">cipher@nexus.grid<br/>+99 (88) 777-6666</p>
                    </div>
                  </div>
                </ul>
              </div>
              
              <div className="bg-panel border border-gray-800 p-6 flex items-center justify-between text-xs tracking-widest uppercase">
                <span className="text-gray-500">Node_Status:</span>
                <span className="text-neon-green flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
                  </span>
                  ACTIVE
                </span>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-panel/50 border border-primary/20 p-8 shadow-[0_0_30px_rgba(0,0,0,0.3)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-r from-primary to-transparent opacity-50"></div>
                <div className="absolute top-0 right-0 w-1 h-32 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
                
                <h2 className="text-2xl font-display font-bold uppercase tracking-[0.2em] mb-8 text-primary">
                  Transmit_Data
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400">Alias [Required]</label>
                    <input
                      type="text" name="name" required value={formData.name} onChange={handleChange}
                      className="w-full bg-dark-bg border border-gray-700 py-3 px-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-colors"
                      placeholder="Enter ID..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gray-400">Return_Node [Required]</label>
                    <input
                      type="email" name="email" required value={formData.email} onChange={handleChange}
                      className="w-full bg-dark-bg border border-gray-700 py-3 px-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-colors"
                      placeholder="Comm Link..."
                    />
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <label className="text-xs uppercase tracking-widest text-gray-400">Message_Heading [Required]</label>
                  <input
                    type="text" name="subject" required value={formData.subject} onChange={handleChange}
                    className="w-full bg-dark-bg border border-gray-700 py-3 px-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-colors"
                    placeholder="Subject..."
                  />
                </div>

                <div className="space-y-2 mb-8">
                  <label className="text-xs uppercase tracking-widest text-gray-400">Encrypted_Payload [Required]</label>
                  <textarea
                    name="message" required rows="5" value={formData.message} onChange={handleChange}
                    className="w-full bg-dark-bg border border-gray-700 py-3 px-4 text-white focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-colors resize-none"
                    placeholder="Input data string here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-transparent border-2 border-primary text-primary px-8 py-4 font-display font-bold uppercase tracking-[0.2em] hover:bg-primary hover:text-dark-bg hover:shadow-neon transition-all w-full md:w-auto"
                >
                  <span className="opacity-50 mr-2">{'>'}</span> INITIALIZE HASH & SEND
                </button>
              </form>
            </div>

          </div>
       </div>
    </div>
  );
};

export default Contact;
