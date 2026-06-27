import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import actiLogo from '../assets/acti-logo.png'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Helper function for clean, reusable desktop navigation active/default states
  const getLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "text-brand-red border-b-2 border-brand-red pb-1 no-underline"
      : "text-brand-black hover:text-brand-red transition-colors no-underline";
  };

  // Helper function for clean mobile dropdown active/default states
  const getMobileLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "text-brand-red font-bold no-underline w-full py-1"
      : "text-brand-black hover:text-brand-red no-underline w-full py-1";
  };

  return (
    <div className="w-full relative z-50">
      {/* Upper Main Nav Bar */}
      <nav className="flex flex-row items-center justify-between px-8 py-4 w-full">
        
        {/* Left Side: Logo & Brand Name */}
        <NavLink to="/" className="flex flex-row items-center gap-3 shrink-0 no-underline">
          <img 
            src={actiLogo} 
            alt="acti logo" 
            className="w-13 h-13 object-contain block shrink-0" 
          />
          <span className="text-brand-red font-logo text-sm font-bold tracking-wider whitespace-nowrap translate-y-[2px]">
            ACTIVITIES
          </span>
        </NavLink>

        {/* --- DESKTOP NAVIGATION --- */}
        <div className="hidden md:flex gap-7 items-center font-heading font-bold text-sm tracking-wide shrink-0">
          {/* 'end' ensures the Home link is only green when precisely on "/" */}
          <NavLink to="/" end className={getLinkClass}>Home</NavLink>
          <NavLink to="/sops" className={getLinkClass}>SOPs</NavLink>
          <NavLink to="/venues" className={getLinkClass}>Venues</NavLink>
          <NavLink to="/emails" className={getLinkClass}>Emails</NavLink>
          <NavLink to="/resources" className={getLinkClass}>Resources</NavLink>
          <NavLink to="/faqs" className={getLinkClass}>FAQs</NavLink>
        </div>

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex md:hidden items-center justify-center p-2 text-brand-black border-2 border-black rounded-lg hover:bg-gray-100 cursor-pointer select-none"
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
      {isOpen && (
        <div className="flex md:hidden flex-col gap-4 pl-8 py-4 w-full bg-brand-gray border-t border-gray-200 font-heading shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          <NavLink to="/" end onClick={() => setIsOpen(false)} className={getMobileLinkClass}>Home</NavLink>
          <NavLink to="/sops" onClick={() => setIsOpen(false)} className={getMobileLinkClass}>SOPs</NavLink>
          <NavLink to="/venues" onClick={() => setIsOpen(false)} className={getMobileLinkClass}>Venues</NavLink>
          <NavLink to="/emails" onClick={() => setIsOpen(false)} className={getMobileLinkClass}>Emails</NavLink>
          <NavLink to="/resources" onClick={() => setIsOpen(false)} className={getMobileLinkClass}>Resources</NavLink>
          <NavLink to="/faqs" onClick={() => setIsOpen(false)} className={getMobileLinkClass}>FAQs</NavLink>
        </div>
      )}
    </div>
  );
}