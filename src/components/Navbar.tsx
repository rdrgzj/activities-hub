import { navigation } from "../data/navigation";
import GlobalSearch from "./GlobalSearch";
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import actiLogo from '../assets/acti-logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const getLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "text-brand-red border-b-2 border-brand-red pb-1 no-underline"
      : "text-brand-black hover:text-brand-red transition-colors no-underline";
  };

  const getMobileLinkClass = ({ isActive }: { isActive: boolean }) => {
    return isActive
      ? "text-brand-red font-bold no-underline w-full py-1"
      : "text-brand-black hover:text-brand-red no-underline w-full py-1";
  };

  return (
    <div className="w-full relative z-50">
      <nav className="flex flex-wrap items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] px-4 sm:px-8 py-4 w-full">

        {/* Left Side: Logo */}
        <NavLink to="/" className="flex flex-row items-center gap-3 shrink-0 no-underline lg:justify-self-start">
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
        <div className="hidden lg:flex gap-3 xl:gap-7 items-center font-heading font-bold text-sm tracking-wide shrink-0">
          {navigation.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={getLinkClass}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* --- MOBILE HAMBURGER BUTTON --- */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex lg:hidden items-center justify-center p-2 text-brand-black border-2 border-black rounded-lg hover:bg-gray-100 cursor-pointer select-none"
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
        <div className="w-full lg:max-w-60 xl:max-w-72 lg:justify-self-end">
          <GlobalSearch />
        </div>
      </nav>

      {/* --- MOBILE DROPDOWN MENU PANEL --- */}
      {isOpen && (
        <div className="flex lg:hidden flex-col gap-4 pl-8 py-4 w-full bg-brand-gray border-t border-gray-200 font-heading shadow-[0_4px_0_0_rgba(0,0,0,1)]">
          {navigation.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setIsOpen(false)}
              className={getMobileLinkClass}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
