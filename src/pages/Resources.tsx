import { FiExternalLink } from "react-icons/fi";

// 1. Keep all your links in one configuration object
const LINKS = {
    venueForms: {
        dcs: "https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=sharing",
        upCursorLetter: "https://docs.google.com/document/d/1ug976-sDELDGHl2_juQdXaMMPVjOYoJrgf68gQEkPRo/edit?usp=sharing"
    },
    external: {
        drive: "#",
        directory: "#",
        cleaning: "#",
        procurement: "#",
        inventory: "#",
        spacesDir: "#"
    }
};

// Helper component using the same icon for all links as requested
function ResourceCard({ title, url }: { title: string, url: string }) {
    return (
        <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-5 bg-white border-2 border-black rounded-[1.25rem] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-50 transition-all cursor-pointer group"
        >
            <span className="font-bold text-brand-black group-hover:underline">{title}</span>
            <FiExternalLink className="text-xl text-brand-black" />
        </a>
    );
}

export default function Resources() {
    return (
        <div className="max-w-6xl mx-auto px-6 py-8 text-left mb-5 space-y-12 font-sans">
            <div>
                <h1 className="text-3xl md:text-5xl font-heading tracking-tight mb-3 text-brand-black font-black uppercase">
                    RESOURCES & FORMS
                </h1>
                <p className="text-base md:text-xl max-w-2xl text-brand-black font-medium">
                    Official forms and external links/references.
                </p>
            </div>

            {/* Venue Forms Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-heading text-brand-black font-bold">Venue Reservation Forms</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                    <ResourceCard title="DCS Form" url={LINKS.venueForms.dcs} />
                    <ResourceCard title="UP CURSOR Letter Template" url={LINKS.venueForms.upCursorLetter} />
                </div>
            </div>

            {/* External Links Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-heading text-brand-black font-bold">External Links</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                    <ResourceCard title="Activities Committee GDrive" url={LINKS.external.drive} />
                    <ResourceCard title="Committee Directory" url={LINKS.external.directory} />
                    <ResourceCard title="Cleaning Schedule" url={LINKS.external.cleaning} />
                    <ResourceCard title="Logistics Procurement Template" url={LINKS.external.procurement} />
                    <ResourceCard title="Tambayan Inventory" url={LINKS.external.inventory} />
                    <ResourceCard title="UPD's Directory of Multi-Purpose Spaces" url={LINKS.external.spacesDir} />
                </div>
            </div>
        </div>
    );
}