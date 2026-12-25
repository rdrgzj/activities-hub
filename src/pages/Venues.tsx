import { GuideContent } from "../components/GuideContent";
import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { venueList, intro } from "../data/Venues";

export default function Venues() {
  const [params, setParams] = useSearchParams();
  const activeVenue = params.get("venue") ?? venueList[0].id;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleSelectVenue = (id: string) => {
    setParams({ venue: id });
    if (containerRef.current) {
      const headerOffset = 140;
      const elementPosition = containerRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const currentVenue = venueList.find((v) => v.id === activeVenue) || venueList[0];

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-8 text-left mb-5 w-full overflow-x-hidden">
      <div className="sticky top-0 z-40 backdrop-blur-md pt-3 pb-3 border-b-2 border-black mb-6 -mx-4 px-4 md:mx-0 md:px-0">
        <h1 className="text-lg md:text-3xl font-heading font-brand-black tracking-tight mb-1">{intro.title}</h1>
        <p className="text-xs md:text-sm text-brand-black-50 mb-3">{intro.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5 px-0.5">
          <span className="italic flex items-center gap-1 text-[11px] text-gray-400">
            {intro.hint}
          </span>
        </div>

        <div className="relative flex items-center">
          <button
            onClick={() => {
              const container = document.getElementById('venue-scroll-container');
              if (container) container.scrollBy({ left: -150, behavior: 'smooth' });
            }}
            className="hidden md:flex absolute left-0 top-1/6 z-10 bg-white/90 backdrop-blur-sm border-2 border-black rounded-full w-6 h-6 text-xs items-center justify-center shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Scroll left"
          >
            ◀
          </button>

          <div
            id="venue-scroll-container"
            className="flex gap-2 overflow-x-auto pb-2 px-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth items-center"
          >
            {venueList.map((venue) => (
              <button
                key={venue.id}
                onClick={() => handleSelectVenue(venue.id)}
                className={`whitespace-nowrap flex-shrink-0 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium border-2 border-black transition-all cursor-pointer ${
                  activeVenue === venue.id
                    ? "bg-zinc-900 text-white shadow-[0_2px_0_0_rgba(0,0,0,1)]"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {venue.title}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              const container = document.getElementById('venue-scroll-container');
              if (container) container.scrollBy({ left: 150, behavior: 'smooth' });
            }}
            className="hidden md:flex absolute right-0 top-1/6 z-10 bg-white/90 backdrop-blur-sm border-2 border-black rounded-full w-6 h-6 text-xs items-center justify-center shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Scroll right"
          >
            ▶
          </button>
        </div>
      </div>

      <div className="bg-white border-2 border-black rounded-[1.25rem] p-4 md:p-8 text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]">
        <h2 className="text-base md:text-2xl font-heading font-bold border-b-2 border-black pb-2 md:pb-3 mb-4">
          {currentVenue.title}
        </h2>
        <div>
          <GuideContent content={currentVenue.content} />
        </div>
      </div>

      <div className="mt-12 text-sm text-gray-500 border-t border-gray-200 pt-6">
        <p>{intro.credits}</p>
      </div>
    </div>
  );
}
