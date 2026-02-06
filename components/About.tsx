
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24">
        <div className="w-full lg:w-1/2 relative reveal reveal-left tilt-card">
          <div className="bg-white p-6 md:p-8 shadow-2xl rounded-sm relative z-10">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/IMG-20260206-WA0003.jpg"
                alt="Claudiu"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-stone-100 -z-0 rounded-sm translate-x-4 translate-y-4" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <span className="text-stone-400 uppercase tracking-widest text-xs mb-4 font-semibold reveal reveal-up">Claudiu / Fotograf</span>
          <div className="overflow-hidden">
            <h2 className="text-4xl md:text-6xl serif text-stone-900 mb-8 leading-tight reveal reveal-mask">
              Caut <span className="italic">emoția autentică</span> în fiecare cadru.
            </h2>
          </div>

          <div className="space-y-6 text-stone-600 leading-relaxed max-w-xl reveal reveal-up stagger-2">
            <p className="text-lg italic font-medium text-stone-800 border-l-2 border-stone-200 pl-6">
              Momentele care nu se repetă, expresiile care spun povești.
            </p>
            <p>
              Cu pasiune pentru imaginea care vorbește mai mult decât cuvintele, cred că o fotografie cu adevărat reușită este mai mult decât tehnică impecabilă – este capacitatea de a surprinde esența persoanei, nu doar imaginea ei.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
