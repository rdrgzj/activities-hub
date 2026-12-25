import { resources } from "../data/Resources";
import { FiExternalLink } from "react-icons/fi";
import { useEffect } from "react";

function ResourceCard({
  id,
  title,
  url,
}: {
  id: string;
  title: string;
  url: string;
}) {
  return (
    <a
      id={`resource-${id}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="scroll-mt-32 flex items-center justify-between p-5 bg-white border-2 border-black rounded-[1.25rem] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-50 transition-all cursor-pointer group"
    >
      <span className="font-bold text-brand-black group-hover:underline">
        {title}
      </span>
      <FiExternalLink className="text-xl text-brand-black flex-shrink-0 ml-4" />
    </a>
  );
}

export default function Resources() {
  useEffect(() => {
    const targetId = window.location.hash.slice(1);

    if (!targetId) return;

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 text-left mb-5 space-y-12 font-sans">
      <div>
        <h1 className="text-3xl md:text-5xl font-heading tracking-tight mb-3 text-brand-black font-black uppercase">
          {resources.title}
        </h1>
        <p className="text-base md:text-xl max-w-2xl text-brand-black font-medium">
          {resources.description}
        </p>
      </div>

      {resources.groups.map(({ title, links }) => (
        <section key={title} className="space-y-4">
          <h2 className="text-xl font-heading text-brand-black font-bold">{title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
            {links.map((link) => <ResourceCard key={link.url} {...link} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
