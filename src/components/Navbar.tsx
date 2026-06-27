import { useState } from 'react';
import cursorLogo from '../assets/cursor-logo.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full relative z-50">
      {/* Upper Main Nav Bar */}
      <nav className="flex flex-row items-center justify-between px-8 py-4 w-full">
        
        {/* Left Side: Logo & Brand Name */}
        <div className="flex flex-row items-center gap-3 shrink-0">
          <img 
            src={cursorLogo} 
            alt="Logistics Hub Logo" 
            className="w-10 h-10 object-contain block shrink-0" 
          />
          <span className="text-[#10743C] font-logo text-xl font-bold tracking-wider whitespace-nowrap">
            LOGISTICS HUB
          </span>
        </div>

        {/* --- DESKTOP NAVIGATION --- */}
        {/* Uses 'hidden md:flex' to show on desktop and vanish automatically on mobile */}
        <div className="hidden md:flex gap-7 items-center font-heading font-bold text-sm tracking-wide shrink-0">
          <a href="#" className="text-[#10743C] border-b-2 border-[#10743C] pb-1 no-underline">Home</a>
          <a href="#sops" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">SOPs</a>
          <a href="#venues" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Venues</a>
          <a href="#emails" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Emails</a>
          <a href="#resources" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Resources</a>
          <a href="#faqs" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">FAQs</a>
        </div>

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        {/* Uses 'flex md:hidden' to only show on mobile screen viewports */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex md:hidden items-center justify-center p-2 text-[#161616] border-2 border-black rounded-lg hover:bg-gray-100 cursor-pointer select-none"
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
      </nav>

      {/* --- MOBILE DROPDOWN MENU PANEL --- */}
      {/* Hidden natively on desktop screens via 'md:hidden' */}
      {isOpen && (
        <div className="flex md:hidden flex-col gap-4 pl-5 py-4 w-full bg-brand-gray border-t border-gray-200 font-heading shadow-[0_4px_0_0_rgba(0,0,0,1)]">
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