import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="z-10 max-w-2xl w-full space-y-8">
        
        {/* Logo / Brand Name */}
        <div className="space-y-2 animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
            Inflixt <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Global</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl font-medium tracking-wide">
            BUILDING FUTURE TECH
          </p>
        </div>

        {/* Separator Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>

        {/* Main Message */}
        <div className="space-y-4 bg-slate-900/50 p-8 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-2xl">
          <h2 className="text-3xl font-bold text-white">Something Amazing is Coming Soon</h2>
          <p className="text-slate-300 leading-relaxed">
            We are currently crafting a premium digital experience. 
            Inflixt Global specializes in high-performance <span className="text-blue-400 font-semibold">Mobile App Development</span> and <span className="text-purple-400 font-semibold">Web Solutions</span> using Flutter & Next.js.
          </p>
        </div>

        {/* Contact Section */}
        <div className="space-y-4 pt-4">
          <p className="text-slate-500 text-sm">Have a project in mind? Let's connect.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Email Button */}
            <a 
              href="mailto:info.inflixtglobal@yahoo.com" 
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all border border-slate-700 font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              Contact via Email
            </a>

            {/* LinkedIn Button */}
            <a 
              href="https://www.linkedin.com/in/dineshmadusankadev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all shadow-lg shadow-blue-600/20 font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              Connect on LinkedIn
            </a>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-slate-600 text-sm">
        &copy; {new Date().getFullYear()} Inflixt Global. All rights reserved.
      </footer>
    </main>
  );
}