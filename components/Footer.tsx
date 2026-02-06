
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 py-24 px-6 md:px-12 text-stone-500">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        <div className="flex flex-col items-center mb-16">
          {/* Logo-ul tau salvat local ca logo.png - Inversat pentru a fi alb pe fundal negru */}
          <img
            src="/logos/logo.png"
            alt="Still Moments Logo"
            className="h-44 w-auto mb-8 opacity-90 invert"
          />
          <div className="text-center">
            <div className="text-2xl font-bold serif tracking-[0.3em] text-white">STILL MOMENTS</div>
            <div className="text-[9px] uppercase tracking-[0.6em] text-stone-600 mt-2">Photography by Claudiu</div>
          </div>
        </div>

        <div className="flex space-x-12 mb-16">
          <a href="#" className="text-[10px] uppercase tracking-[0.4em] font-bold hover:text-white transition-colors duration-500">
            Instagram
          </a>
          <a href="https://wa.me/1234567890" className="text-[10px] uppercase tracking-[0.4em] font-bold hover:text-white transition-colors duration-500">
            WhatsApp
          </a>
          <a href="mailto:hello@stillmoments.com" className="text-[10px] uppercase tracking-[0.4em] font-bold hover:text-white transition-colors duration-500">
            Email
          </a>
        </div>

        <div className="w-full h-px bg-white/5 mb-12" />

        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8">
          <p className="text-[9px] uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} Still Moments Archive.
          </p>
          <div className="flex space-x-8 text-[9px] uppercase tracking-[0.4em]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
