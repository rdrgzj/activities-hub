import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { searchIndex } from "../data/searchIndex";

export default function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const terms = query.toLowerCase().match(/\S+/g) ?? [];
  const showResults = isOpen && terms.length > 0;

  useEffect(() => {
    if (!showResults) return;

    function closeOutside(event: Event) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [showResults]);

  const groups = new Map<string, typeof searchIndex>();
  if (showResults) {
    for (const item of searchIndex) {
      const content = [item.title, item.category, item.alias].join(" ").toLowerCase();
      if (!terms.every((term) => content.includes(term))) continue;

      const group = groups.get(item.category) ?? [];
      group.push(item);
      groups.set(item.category, group);
    }
  }

  // Treat punctuation as literal text and match longer terms first.
  const pattern = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => term.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&"))
    .join("|");
  const matches = new RegExp("(" + pattern + ")", "gi");

  function highlight(text: string) {
    return text.split(matches).map((part, index) =>
      index % 2 === 1 ? (
        <mark key={index} className="bg-yellow-200 text-brand-black">{part}</mark>
      ) : part
    );
  }

  return (
    <div
      ref={container}
      className="relative w-4/5 max-w-sm mx-auto lg:w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          input.current?.focus();
          setIsOpen(false);
        }
      }}
    >
      <div className="flex items-center gap-3 border-2 border-black rounded-lg px-3 py-2 bg-white focus-within:border-brand-red">
        <FiSearch size={20} aria-hidden="true" />
        <input
          ref={input}
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          className="min-w-0 w-full text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            className="shrink-0 cursor-pointer hover:text-brand-red"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            <FiX size={20} />
          </button>
        )}
      </div>

      {showResults && (
        <div className="absolute right-0 z-50 mt-2 w-full lg:w-80 bg-white border-2 border-black rounded-lg max-h-80 overflow-y-auto shadow-lg divide-y divide-gray-200">
          {groups.size === 0 && (
            <p role="status" className="p-4 text-gray-500">No results found.</p>
          )}
          {Array.from(groups, ([category, items]) => (
            <section key={category} className="py-2">
              <h3 className="px-4 py-1 text-xs text-brand-red font-bold">
                {highlight(category)}
              </h3>
              {items.map((item) => (
                <Link
                  key={item.path + item.title}
                  to={item.path}
                  onClick={() => {
                    setQuery("");
                    setIsOpen(false);
                    requestAnimationFrame(() => {
                      const target = document.getElementById(window.location.hash.slice(1));
                      if (target) target.scrollIntoView({ block: "start" });
                      else window.scrollTo(0, 0);
                    });
                  }}
                  className="block px-4 py-2 text-brand-black hover:bg-gray-100 focus:bg-gray-100"
                >
                  {highlight(item.title)}
                </Link>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
