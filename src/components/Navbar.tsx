import cursorLogo from '../assets/cursor-logo.png'; 

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white w-full">
      {/* Left Side: Logo Image + Brand Name Text */}
      <div className="flex items-center space-x-3 shrink-0">
        <img 
          src={cursorLogo} 
          alt="Logistics Hub Logo" 
          width="40"
          height="40"
          style={{ width: '40px', height: '40px', minWidth: '40px', minHeight: '40px' }}
          className="object-contain block" 
        />
        <span className="text-[#10743C] font-logo text-xl font-bold tracking-wider text-emerald-800 whitespace-nowrap">
          LOGISTICS HUB
        </span>
      </div>

      {/* Right Side: Navigation Links with explicit layout properties */}
      <div className="flex flex-wrap items-center justify-center gap-6 px-8 py-4 font-heading">
        <a href="#" className="text-[#10743C] pb-1 no-underline">Home</a>
        <a href="#sops" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">SOPs</a>
        <a href="#venues" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Venues</a>
        <a href="#emails" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Emails</a>
        <a href="#resources" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">Resources</a>
        <a href="#faqs" className="text-[#161616] hover:text-[#10743C] transition-colors no-underline">FAQs</a>
      </div>
    </nav>
  );
}