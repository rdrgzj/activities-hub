import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import type { Guide } from "../data/guide";
import { GuideContent } from "./GuideContent";

interface Props {
  intro: { title: string; description: string };
  items: Guide[];
}

export function GuideAccordion({ intro, items }: Props) {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const activeItem = params.get("item");

  useEffect(() => {
    if (activeItem === null) return;

    const targetId = location.hash.slice(1) || `item-${activeItem}`;

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [activeItem, location.hash]);

  return (
    <>
      <h1 className="text-2xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
        {intro.title}
      </h1>
      <p className="text-sm md:text-xl text-brand-black-50 max-w-2xl">{intro.description}</p>
      <div className="flex flex-col gap-5 py-10 mx-auto w-full">
        {items.map(({ title, content }, index) => {
          const isOpen = params.get("item") === String(index);
          return (
            <div
              key={title}
              id={"item-" + index}
              className="scroll-mt-32 bg-white border-2 border-black rounded-[1.25rem] overflow-hidden text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]"
            >
              <button
                aria-expanded={isOpen}
                aria-controls={"panel-" + index}
                onClick={() => setParams(isOpen ? {} : { item: String(index) })}
                className="w-full flex items-center justify-between p-4 md:p-6 cursor-pointer font-heading hover:bg-gray-50/50"
              >
                <span className="text-left text-sm md:text-xl">{title}</span>
                <span aria-hidden="true" className={`text-base md:text-xl transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}>
                  &gt;
                </span>
              </button>
              <div
                id={"panel-" + index}
                inert={!isOpen}
                className={`grid transition-all duration-300 px-6 border-black ${isOpen ? "grid-rows-[1fr] pb-6 border-t-2 pt-4" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <GuideContent content={content} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
