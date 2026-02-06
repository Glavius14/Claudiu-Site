
import React, { useState, useEffect } from 'react';

const Contact: React.FC = () => {
    const cardRef = React.useRef<HTMLDivElement>(null);
    const [isCopied, setIsCopied] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Detect mobile device
    useEffect(() => {
        const checkMobile = () => {
            // Check for touch device and small screen width
            const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;
            setIsMobile(isTouchDevice && isSmallScreen);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        // Disable tilt effect on mobile
        if (isMobile || !cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        if (isMobile || !cardRef.current) return;
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    const handleEmailClick = () => {
        if (isMobile) {
            // On mobile, open email client directly
            window.location.href = 'mailto:goianclaudiu4@gmail.com';
        } else {
            // On desktop, copy to clipboard
            navigator.clipboard.writeText('goianclaudiu4@gmail.com');
            setIsCopied(true);
            setTimeout(() => {
                setIsCopied(false);
            }, 2000);
        }
    };

    return (
        <section id="contact" className="relative py-40 px-6 md:px-12 bg-[#0c0c0c] overflow-visible">

            {/* Container specifically sized to be a vertical rectangle if needed, but 'max-w-xl' gives it a nice portrait ratio */}
            <div className="max-w-xl mx-auto w-full relative z-10 flex justify-center items-center" style={{ overflow: 'visible' }}>

                {/* Contact Methods Card */}
                <div className="w-full reveal reveal-up" style={{ overflow: 'visible' }}>
                    <div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="p-12 md:p-20 backdrop-blur-3xl bg-white/[0.02] border border-white/[0.05] shadow-[0_50px_100px_rgba(0,0,0,0.8)] rounded-xl relative group transition-transform duration-100 ease-out text-center"
                        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                    >
                        <span className="text-stone-700 uppercase tracking-[0.8em] text-[9px] mb-12 block font-black">Inquiry Channels</span>
                        <h2 className="text-5xl md:text-7xl serif text-white mb-20 leading-none">
                            Let's <br /><span className="italic text-stone-500">Connect.</span>
                        </h2>

                        {/* Vertical Stack */}
                        <div className="flex flex-col justify-center items-center gap-16">
                            {/* Email */}
                            <div className="group/item flex flex-col space-y-4 items-center transform transition-transform duration-500 hover:scale-105" style={{ transform: 'translateZ(20px)' }}>
                                <span className="text-stone-800 text-[8px] mono tracking-[0.5em] uppercase font-black">Electronic Mail</span>
                                <button
                                    onClick={handleEmailClick}
                                    className={`text-xl md:text-2xl tracking-tighter transition-all font-light border-b border-transparent hover:border-white/20 pb-1 uppercase ${isCopied ? 'text-stone-500' : 'text-stone-200 hover:text-white'
                                        }`}
                                >
                                    <span>{isCopied && !isMobile ? 'COPIED TO CLIPBOARD' : 'GOIANCLAUDIU4@GMAIL.COM'}</span>
                                </button>
                            </div>

                            {/* Instagram */}
                            <div className="group/item flex flex-col space-y-4 items-center transform transition-transform duration-500 hover:scale-105" style={{ transform: 'translateZ(20px)' }}>
                                <span className="text-stone-800 text-[8px] mono tracking-[0.5em] uppercase font-black">Social Feed</span>
                                <a href="https://www.instagram.com/still_moments_tm?igsh=aTd6ZGZlM3RlemZu" target="_blank" rel="noopener noreferrer" className="text-stone-200 text-xl md:text-2xl tracking-tighter hover:text-white transition-all font-light border-b border-transparent hover:border-white/20 pb-1">
                                    @STILLMOMENTS_BY_CLAUDIU
                                </a>
                            </div>

                            {/* WhatsApp */}
                            <div className="group/item flex flex-col space-y-4 items-center transform transition-transform duration-500 hover:scale-105" style={{ transform: 'translateZ(20px)' }}>
                                <span className="text-stone-800 text-[8px] mono tracking-[0.5em] uppercase font-black">Instant Messaging</span>
                                <a href="https://wa.me/c/40750618408" target="_blank" rel="noopener noreferrer" className="text-stone-200 text-xl md:text-2xl tracking-tighter hover:text-white transition-all font-light border-b border-transparent hover:border-white/20 pb-1 flex items-center gap-3">
                                    WHATSAPP DIALOGUE
                                    <svg className="w-4 h-4 opacity-50" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                </a>
                            </div>
                        </div>

                        <div className="mt-24 opacity-10" style={{ transform: 'translateZ(10px)' }}>
                            <span className="text-[10px] tracking-[1em] text-white/50">ESTABLISHED ARCHIVE</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
