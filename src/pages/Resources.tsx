import { FiExternalLink } from "react-icons/fi";

// Configuration object with all links grouped by category
const LINKS = {
    activitiesCommittee: {
        cleaning: "https://docs.google.com/spreadsheets/d/1UYUekmRJ1jmqKtlb68K0LQ1az9GSg_vMS9h7ft7WqzY/edit?gid=0#gid=0",
        procurement: "https://docs.google.com/spreadsheets/d/10tlTpPp7OZw-p-dqpKJcBlrO7hmwdS23kKqAkeBFDjE/edit?gid=1798135399#gid=1798135399",
        inventory: "https://drive.google.com/open?id=1bUSweg3iGS_O_4Ld6gDRQJf281jT0ef06UU2OvxpbGs&usp=drive_copy",
    },
    venueForms: {
        helpdesk: "https://docs.google.com/forms/d/e/1FAIpQLSfVzYuI5-Mes6rDvMorsf-ZF_bnxY0ZRD8ffLjZrazO2j7XtA/viewform",
        dcs: "https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=sharing",
        upCursorLetter: "https://docs.google.com/document/d/1ug976-sDELDGHl2_juQdXaMMPVjOYoJrgf68gQEkPRo/edit?usp=sharing",
        stat: "https://drive.google.com/open?id=1ni_zPpLBHVmNrS8WQvbjF8zk5UBUAGlO&usp=drive_copy"
    },
    external: {
        spacesDir: "https://oica.upd.edu.ph/culture-arts-in-up-diliman/cultural-facilities/multi-purpose-spaces/?phrase=2026",
        orgGuide: "https://drive.google.com/open?id=1zYTBhJ8bodPi6YIoZz_dvHCKexEkSzr5&usp=drive_copy"
    }
};

function ResourceCard({ title, url }: { title: string; url: string }) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-5 bg-white border-2 border-black rounded-[1.25rem] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-50 transition-all cursor-pointer group"
        >
            <span className="font-bold text-brand-black group-hover:underline">{title}</span>
            <FiExternalLink className="text-xl text-brand-black flex-shrink-0 ml-4" />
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

            <div className="space-y-4">
                <h2 className="text-xl font-heading text-brand-black font-bold">
                    Activities Committee Files
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                    <ResourceCard title="Cleaning Schedule" url={LINKS.activitiesCommittee.cleaning} />
                    <ResourceCard title="Logistics Procurement Template" url={LINKS.activitiesCommittee.procurement} />
                    <ResourceCard title="Tambayan Inventory" url={LINKS.activitiesCommittee.inventory} />
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-heading text-brand-black font-bold">
                    Venue Reservation Forms
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                    <ResourceCard title="DCS Helpdesk Form" url={LINKS.venueForms.helpdesk} />
                    <ResourceCard title="UP CURSOR Letter Template" url={LINKS.venueForms.upCursorLetter} />
                    <ResourceCard title="DCS Form" url={LINKS.venueForms.dcs} />
                    <ResourceCard title="Stat Rental Request Form" url={LINKS.venueForms.stat} />
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-heading text-brand-black font-bold">
                    External Links
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                    <ResourceCard
                        title="UPD's Directory of Multi-Purpose Spaces"
                        url={LINKS.external.spacesDir}
                    />
                    <ResourceCard
                        title="Organization Activity Guide"
                        url={LINKS.external.orgGuide}
                    />
                </div>
            </div>
        </div>
    );
}