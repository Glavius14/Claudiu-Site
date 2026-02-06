
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 md:gap-24">
        <div className="w-full lg:w-1/2 relative reveal reveal-left tilt-card">
          <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl relative z-10">
            <img
              src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=1000"
              alt="Claudiu"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-stone-100 -z-0 rounded-sm translate-x-4 translate-y-4" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <span className="text-stone-400 uppercase tracking-widest text-xs mb-4 font-semibold reveal reveal-up">Claudiu / Visual Storyteller</span>
          <div className="overflow-hidden">
            <h2 className="text-5xl md:text-7xl serif text-stone-900 mb-8 leading-tight reveal reveal-mask">
              I capture the silent <br /><span className="italic">poetry</span> of moments.
            </h2>
          </div>

          <div className="space-y-6 text-stone-600 leading-relaxed max-w-xl reveal reveal-up stagger-2">
            <p className="text-lg italic font-medium text-stone-800 border-l-2 border-stone-200 pl-6">
              Visual storyteller focusing on the intersections of fashion, light, and human narrative.
            </p>
            <p>
              With over a decade of experience in editorial and portrait photography, I believe that a great photograph is more than just a composition of pixels—it's a dialogue between the seen and the felt.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-12 reveal reveal-up stagger-3">
            <div className="group">
              <h4 className="text-stone-900 font-bold mb-2 group-hover:text-stone-400 transition-colors">Experience</h4>
              <p className="text-sm text-stone-500">12+ Years Professional</p>
            </div>
            <div className="group">
              <h4 className="text-stone-900 font-bold mb-2 group-hover:text-stone-400 transition-colors">Vision</h4>
              <p className="text-sm text-stone-500">Minimal & Timeless</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
