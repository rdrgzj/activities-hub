import { useState, useEffect } from 'react';
import cursorLogo from '../assets/cursor-logo.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Tracks window sizes explicitly
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsOpen(false); // Auto-close menu if resizing back to desktop
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full relative z-50 bg-white">
      {/* Upper Main Nav Bar: Houses Logo and Desktop Links/Mobile Button */}
      <nav className="flex flex-row items-center justify-between px-8 py-4 w-full">
        
        {/* Left Side: Logo Image + Brand Name Text */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' }} className="shrink-0">
          <img 
            src={cursorLogo} 
            alt="Logistics Hub Logo" 
            style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px' }}
            className="object-contain block" 
          />
          <span className="text-[#10743C] font-logo text-xl font-bold tracking-wider whitespace-nowrap">
            LOGISTICS HUB
          </span>
        </div>

        {/* --- DESKTOP NAVIGATION --- */}
        {!isMobile && (
          <div 
            style={{ display: 'flex', gap: '28px', alignItems: 'center' }} 
            className="font-heading font-bold text-sm tracking-wide shrink-0"
          >
            <a href="#" className="text-[#10743C] border-b-2 border-[#10743C] pb-1 no-underline">Home</a>
            <a href="#sops" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">SOPs</a>
            <a href="#venues" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Venues</a>
            <a href="#emails" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Emails</a>
            <a href="#resources" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Resources</a>
            <a href="#faqs" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">FAQs</a>
          </div>
        )}

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        {isMobile && (
          <button 
            onClick={() => setIsOpen(!isOpen)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px' }}
            className="text-[#161616] border-2 border-black rounded-lg hover:bg-gray-100 cursor-pointer select-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        )}
      </nav>

      {/* --- MOBILE DROPDOWN MENU PANEL --- */}
      {/* FIXED: Placed OUTSIDE the flexbox nav row container block so it falls directly underneath it perfectly */}
      {isMobile && isOpen && (
        <div 
          style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingLeft: '20px', paddingTop: '15px', paddingBottom: '15px' }}
          className="w-full bg-white border-t border-gray-200 font-heading font-bold text-base shadow-[0_4px_0_0_rgba(0,0,0,1)] flex-col"
        >
          <a href="#" onClick={() => setIsOpen(false)} className="text-[#10743C] no-underline w-full py-1">Home</a>
          <a href="#sops" onClick={() => setIsOpen(false)} className="text-[#161616] no-underline w-full py-1">SOPs</a>
          <a href="#venues" onClick={() => setIsOpen(false)} className="text-[#161616] no-underline w-full py-1">Venues</a>
          <a href="#emails" onClick={() => setIsOpen(false)} className="text-[#161616] no-underline w-full py-1">Emails</a>
          <a href="#resources" onClick={() => setIsOpen(false)} className="text-[#161616] no-underline w-full py-1">Resources</a>
          <a href="#faqs" onClick={() => setIsOpen(false)} className="text-[#161616] no-underline w-full py-1">FAQs</a>
        </div>
      )}
    </div>
  );
}