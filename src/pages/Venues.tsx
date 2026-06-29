import { useState } from "react";
// import { Link } from "react-router-dom";

interface Venue {
    title: string;
    content: React.ReactNode;
}

export default function Venues() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    const venueList: Venue[] = [
        {
            title: 'Balay Kalinaw',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'Department of Computer Science (DCS)',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'Institute of Civil Engineering',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'Melchor Hall',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'Palma Hall',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'School of Statistics',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'Student Union Building (SUB)',
            content: (
                <div>
                </div>
            )
        },
        {
            title: 'UPIS (Note: Under Renov)',
            content: (
                <div>
                </div>
            )
        },
    ]

    return (
        <div className="max-w-6xl mx-auto px-6 py-8 text-left mb-5">
            <h1 className="text-2xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
            Venue Reservation Guidelines
            </h1>
            <p className="text-sm md:text-xl text-brand-black-50 max-w-2xl">
            How to reserve and what to prepare in different UPD buildings.
            </p>

            <div className="flex flex-col gap-5 py-10 mx-auto w-full">
                {venueList.map((venue, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div
                        key={index}
                        className="bg-white border-2 border-black rounded-[1.25rem] transition-all duration-100 overflow-hidden text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]"
                        >
                        <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-center justify-between p-4 md:p-6 cursor-pointer font-heading hover:bg-gray-50/50"
                        >
                            <span className="text-left text-sm md:text-xl">{venue.title}</span>
                            <span className={`text-base md:text-xl transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                            &gt;
                            </span>
                        </button>

                        <div 
                            className={`transition-all duration-300 ease-in-out px-6 border-black overflow-hidden
                            ${isOpen ? 'max-h-[1000px] pb-6 opacity-100 border-t-2 pt-4' : 'max-h-0 opacity-0 border-t-0'}`}
                        >
                            {venue.content}
                        </div>
                        </div>
                    );
                })}
            </div>
            <div>
                [Credits section .. to edit]
            </div>
        </div>
    )

}