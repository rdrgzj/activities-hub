import { useState } from "react";
import { Link } from "react-router-dom";

interface Category {
    title: string;
    content: React.ReactNode;
}

export default function SOPs() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    const sopsList: Category[] = [
        {
            title: 'General Rules & Working Hours',
            content: (
                <div className="space-y-4 text-sm font-sans text-brand-black">
                    <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                        <li><strong>Official Working Hours:</strong> Monday to Saturday, 7:00 AM – 10:00 PM.</li>
                        <li>Avoid pinging fellow committee members in the Discord channel unless it is an urgent matter.</li>
                        <li>You may send messages to the Committee Head from 10:00 PM onwards, but immediate replies are not guaranteed.</li>
                        <li><strong>Primary Platform:</strong> Discord is our main communication platform. Messenger can be used as a backup fallback platform.</li>
                    </ul>
                </div>
            )
        },
        {
        title: 'Tambayan Maintenance',
        content: (
            <div className="space-y-4 text-sm font-sans text-brand-black">
            <div>
                <h4 className="font-bold  mb-1">General Cleaning (Monthly)</h4>
                <p>Executed once a month. Every member must attend at least half of the total general cleanings. The inventory forms must be updated during this cleaning frame.</p>
            </div>
            <div>
                <h4 className="font-bold  mb-1">Weekly Tambayan Cleaning</h4>
                <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                    <li>Three members assigned per week.</li>
                    <li><strong>Friday Cleaners:</strong> Max of two members. </li>
                    <li><strong>Whenever Cleaners:</strong> Remaining members can clean anytime from Mon–Thurs.</li>
                    <li>Send the proof in the Discord thread upon completion.</li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold  mb-1">Day-to-Day Maintenance</h4>
                <p>Keep items in proper places. Unplug all electronics before leaving. Empty the trash can whenever full.</p>
            </div>
            </div>
        )
        },
        {
        title: 'Venue Reservations & Endorsements',
        content: (
            <div className="space-y-4 text-sm font-sans text-brand-black">
            <div>
                <h4 className="font-bold text-brand-black mb-1">Booking Deadlines</h4>
                <p>Secure Engineering spaces (DCS, Melchor Hall) at least 2 weeks ahead. For other UPD spaces, secure at least 3 weeks ahead since some of them tend to be more strict for organizations outside their department/college.</p>
            </div>
            <div>
                <h4 className="font-bold text-brand-black mb-1">Urgency Tip</h4>
                <p>Offices answer slow on email. Call or visit in-person for quick responses.</p>
            </div>
            <div>
                <h4 className="font-bold text-brand-black mb-1">Endorsements</h4>
                <p>Some colleges require the endorsement of an org adviser before reserving a venue. For official endorsements, email Sir Francis George Cabarle (<span className="font-mono bg-gray-100 px-1 rounded">fccabarle@up.edu.ph</span>) or Sir Henry Adorna (<span className="font-mono bg-gray-100 px-1 rounded">hnadorna@up.edu.ph</span>).</p>
            </div>
            <div className="p-3 bg-brand-white border-l-4 border-brand-red font-sans text-s text-brand-black rounded-r-lg space-y-1">
                Note: You may use the{' '}
                <Link to="/venues" className="font-bold text-brand-red underline hover:text-brand-black transition-colors">
                    Venues
                </Link>{' '}
                page for your reference regarding colleges' reservation guidelines.
            </div>
            </div>
        )
        },
        {
        title: 'Email',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
                <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                    <li>Kindly use the Activities Committee's email address for all org-related logistics communications.</li>
                    <li>Follow standard email etiquette. Update the email signature before sending. Label emails with relevant tags.</li>
                    <li>Strictly send an email during <strong>office hours:</strong> 8:00 AM - 5:00 PM</li>
                </ul>
            </div>
        )
        },
        {
        title: 'Procurement of Materials',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
                <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                    <li>Use the Logistics Procurement Template as your main tracker for your respective team’s logistical needs.</li>
                    <li>Kindly Make a Copy of the Template Sheet and rename it to your respective team/event’s name (e.g., <code>Halloween Party - Recre Team</code>).</li>
                    <li>Move the sheet to your team’s folder for easy access. Insert the link of receipt images in the Receipts Section for reimbursement.</li>
                    <li><strong>TAOB Protocol:</strong> Team &gt; Acti &gt; Org &gt; Buy. Check with your team first, then fellow Acti members, then ask on Discord (<code>genchat</code>/<code>general-lf</code>). If all choices fail, buy the item (consult with Finance Managers regarding the budget first).</li>
                </ul>
            </div>
        )
        },
        {
        title: 'Reimbursement',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
                <ul className="list-disc pl-5 space-y-2 leading-relaxed">
                    <li>Before making any purchases, make sure that it is cleared with the team's Finance Manager.</li>
                    <li>Ensure that the budget proposal is agreed upon with your respective Finance Managers before procuring materials to avoid conflicts.</li>
                    <li>Refer to Finance’s SOPs for this semester for their budget proposal and reimbursement guidelines.</li>
                </ul>
            </div>
        )
        },
        {
        title: 'Tech Management (PASALO)',
        content: (
            <div className="space-y-4 text-sm font-sans text-brand-black">
            <div>
                <h4 className="font-bold mb-1">Slides Protocol</h4>
                <p>Use Extended Display settings for projector screens. Read through the event scripts and slide layouts ahead of time.</p>
            </div>
            <div>
                <h4 className="font-bold mb-1">Pasalo Rules</h4>
                <p>If you cannot make your assigned event slot, notify the head at least 1 day prior and find an available substitute. Substitutes are rewarded with <strong>SUGAR points</strong> to reduce renewal fees next term.</p>
            </div>
            </div>            
        )
        }
    ];
    
    return (
        <div className="max-w-6xl mx-auto px-6 py-8 text-left mb-5">
            <h1 className="text-2xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
                Standard Operating Procedures
            </h1>
            <p className="text-sm md:text-xl text-brand-black-50 max-w-2xl">
                Step-by-step processes for all major logistics workflows. Click any SOP to expand.
            </p>

            <div className="flex flex-col gap-5 py-10 max-w-3xl mx-auto w-full">
                {sopsList.map((sop, index) => {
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
                        <span className="text-left text-sm md:text-xl">{sop.title}</span>
                        <span className={`text-base md:text-xl transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                        &gt;
                        </span>
                    </button>

                    <div 
                        className={`transition-all duration-300 ease-in-out px-6 border-black overflow-hidden
                        ${isOpen ? 'max-h-[1000px] pb-6 opacity-100 border-t-2 pt-4' : 'max-h-0 opacity-0 border-t-0'}`}
                    >
                        {sop.content}
                    </div>
                    </div>
                );
                })}
            </div>
            
            <div className=" bg-brand-red/1 border-2 border-brand-red rounded-[1.25rem] p-7">
            <div>
            <h2 className="text-2xl font-black font-heading tracking-tight text-brand-red mb-4 uppercase">
                Important Reminders
            </h2>
            
            <div className="space-y-6 font-sans">
                <div>
                <h3 className="font-bold text-gray-900 mb-1">Organization</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    • Always try to make the Tambayan, or anywhere with CURSOR members a fun and safe space. 
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    • If possible, take care of your fellow members especially outside (and especially when drinking).
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    • Try and be the first person to reach out! Make sure everybody feels involved in the Tambayan or in different org activities.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                    • Let’s try and really bond as a Committee so we can set an example for the rest of the org. Actigang!
                </p>
                </div>

                <div>
                <h3 className="font-bold text-gray-900 mb-1">Self-Care</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                    • Don’t be afraid to reach out, especially when you have questions or concerns! 
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                    • Always prioritize your personal well-being, but please try to inform your Committee and team members regarding any such issues.
                </p>
                </div>

                <div className="bg-brand-white border-l-4 border-brand-red p-3">
                <p className="text-sm font-bold text-gray-800 leading-relaxed italic">
                    This is a safe space for all. Let’s all be willing to hear everyone's suggestions and/or concerns.
                </p>
                </div>
            </div>
            </div>
            </div>
        </div>
    )
}