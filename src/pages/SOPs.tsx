import { useState } from "react";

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
            <p>• <strong>Official Working Hours:</strong> Monday to Saturday, 7:00 AM – 10:00 PM.</p>
            <p>• Avoid pinging fellow committee members in the Discord channel unless it is an urgent matter.</p>
            <p>• You may send messages to the Committee Head from 10:00 PM onwards, but immediate replies are not guaranteed.</p>
            <p>• <strong>Primary Platform:</strong> Discord is our main communication platform. Messenger can be used as a backup fallback platform.</p>
            </div>
        )
        },
        {
        title: 'Committee Members Directory (to be updated)',
        content: (
            <div className="overflow-x-auto border border-black rounded-xl">
            <table className="w-full text-left text-xs font-sans text-brand-black border-collapse">
                <thead>
                <tr className="bg-gray-100 border-b border-black text-brand-black">
                    <th className="p-3">Name</th>
                    <th className="p-3">UP E-mail</th>
                    <th className="p-3">Discord</th>
                    <th className="p-3">Contact</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                <tr><td className="p-3 font-bold ">Gela Macuha</td><td className="p-3">admacuha@up.edu.ph</td><td className="p-3 font-mono">paupau___</td><td className="p-3">0918 275 5766</td></tr>
                <tr><td className="p-3 font-bold ">Jana Rodriguez</td><td className="p-3">jbrodriguez6@up.edu.ph</td><td className="p-3 font-mono">f.ayeee</td><td className="p-3">0961 077 1072</td></tr>
                <tr><td className="p-3 font-bold ">Renee Cedol</td><td className="p-3">racedol@up.edu.ph</td><td className="p-3 font-mono">itsririii</td><td className="p-3">0929 466 7752</td></tr>
                <tr><td className="p-3 font-bold ">Ira Aquino</td><td className="p-3">rtaquino6@up.edu.ph</td><td className="p-3 font-mono">sheanmiki1</td><td className="p-3">0920 835 9271</td></tr>
                <tr><td className="p-3 font-bold ">Jowee Magturo</td><td className="p-3">jgmagturo@up.edu.ph</td><td className="p-3 font-mono">jw.stn</td><td className="p-3">0976 216 1173</td></tr>
                <tr><td className="p-3 font-bold ">Erin Celestial</td><td className="p-3">mtcelestial@up.edu.ph</td><td className="p-3 font-mono">svaire</td><td className="p-3">0915 112 0874</td></tr>
                <tr><td className="p-3 font-bold ">Ariz Alberto</td><td className="p-3">aaalberto1@up.edu.ph</td><td className="p-3 font-mono">maninistis</td><td className="p-3">0976 338 9988</td></tr>
                <tr><td className="p-3 font-bold ">Jim Chen</td><td className="p-3">jachen@up.edu.ph</td><td className="p-3 font-mono">kero_s3ne</td><td className="p-3">0962 447 5006</td></tr>
                <tr><td className="p-3 font-bold ">Art Saquilayan</td><td className="p-3">avsaquilayan@up.edu.ph</td><td className="p-3 font-mono">electrocharged</td><td className="p-3">0945 770 2712</td></tr>
                <tr><td className="p-3 font-bold ">Simwel Pante</td><td className="p-3">sepante1@up.edu.ph</td><td className="p-3 font-mono">altzu</td><td className="p-3">0977 166 3933</td></tr>
                <tr><td className="p-3 font-bold ">Dayi Yap</td><td className="p-3">dsyap1@up.edu.ph</td><td className="p-3 font-mono">doyeyy</td><td className="p-3">0945 397 9996</td></tr>
                </tbody>
            </table>
            </div>
        )
        },
        {
        title: 'Tambayan Maintenance',
        content: (
            <div className="space-y-4 text-sm font-sans text-brand-black">
            <div>
                <h4 className="font-bold  mb-1">General Cleaning (Monthly)</h4>
                <p>Executed once a month. Every member must attend at least half of the cleanings. The inventory forms must be updated during this cleaning frame.</p>
            </div>
            <div>
                <h4 className="font-bold  mb-1">Weekly Duty Matrix</h4>
                <p>Three members assigned per week. <strong>Friday Cleaners:</strong> Max of two members. <strong>Whenever Cleaners:</strong> Remaining members finish tasks anytime Mon–Thurs. Expected load is 4 to 5 instances per member each semester. Ping the Head in the Discord thread with photo proof upon completion.</p>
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
                <p>Secure Engineering spaces (DCS, Melchor Hall, SUB) at least 1.5 weeks ahead. For other UPD spaces, secure at least 2.5 weeks ahead.</p>
            </div>
            <div>
                <h4 className="font-bold text-brand-black mb-1">Urgency Tip</h4>
                <p>Offices answer slow on email. Call or visit in-person for quick responses.</p>
            </div>
            <div>
                <h4 className="font-bold text-brand-black mb-1">Endorsements</h4>
                <p>Some colleges require the endorsement of org advisers before reserving a venue. For official endorsements, email Sir Francis George Cabarle (<span className="font-mono bg-gray-100 px-1 rounded">fccabarle@up.edu.ph</span>) or Sir Henry Adorna (<span className="font-mono bg-gray-100 px-1 rounded">hnadorna@up.edu.ph</span>).</p>
            </div>
            </div>
        )
        },
        {
        title: 'Email',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
            <p>• Kindly use the Acti Comm's email address for all org-related logistics communications.</p>
            <div className="p-3 bg-gray-50 border-l-4 border-[#10743C] font-mono text-xs text-gray-700 rounded-r-lg space-y-1">
                <strong>Email Accounts:</strong> acti.upcursor@gmail.com <br />
                <strong>Password:</strong> <span className="bg-black text-black px-1.5 py-0.5 rounded">B3st^94ng#</span> <br />
                <em>*Ping or message the Committee Head to approve the 2FA.</em>
            </div>
            <p>• Follow standard email etiquette. Update the email signature before sending. Label emails with relevant tags.</p>
            <p>• Only send an email during <strong>office hours:</strong> 8:00 AM - 5:00 PM</p>
            </div>
        )
        },
        {
        title: 'Procurement of Materials',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
            <p>• Use the Logistics Procurement Template as your main tracker for your respective team’s logistical needs.</p>
            <p>• Kindly Make a Copy of the Template Sheet and rename it to your respective team/event’s name (e.g., <code>Halloween Party - Recre Team</code>).</p>
            <p>• Move the sheet to your team’s folder for easy access. Insert the link of receipt images in the Receipts Section for reimbursement.</p>
            <p>• <strong>TAOB Protocol:</strong> Team &gt; Acti &gt; Org &gt; Buy. Check with your team first, then fellow Acti members, then ask on Discord (<code>genchat</code>/<code>general-lf</code>). If all choices fail, buy the item (consult with Finance Managers regarding the budget first).</p>
            </div>
        )
        },
        {
        title: 'Reimbursement',
        content: (
            <div className="space-y-3 text-sm font-sans text-brand-black">
            <p>• Before making any purchases, make sure that it is cleared with the team's Finance Manager.</p>
            <p>• Ensure that the budget proposal is agreed upon with your respective Finance Managers before procuring materials to avoid conflicts.</p>
            <p>• Refer to Finance’s SOPs for this semester for their budget proposal and reimbursement guidelines.</p>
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
                <p>If you cannot make your assigned event slot, notify the head at least 1 day prior and locate an available substitute switcher. Substitutes are rewarded with <strong>SUGAR points</strong> to reduce renewal fees next term.</p>
            </div>
            </div>            
        )
        }
    ];
    
    return (
        <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
                Standard Operating Procedures
                </h1>
                <p className="text-lg text-brand-black max-w-2xl font-sans leading-relaxed">
                Step-by-step processes for all major logistics workflows. Click any SOP to expand.
                </p>

                <div className="flex flex-col gap-5 py-10 max-w-3xl mx-auto w-full">
                    {sopsList.map((sop, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div 
                        key={index}
                        className="bg-white border-2 border-black rounded-[1.25rem] transition-all duration-200 overflow-hidden text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]"
                        >
                        <button
                            onClick={() => toggleAccordion(index)}
                            className="w-full flex items-center justify-between p-6 cursor-pointer font-bold font-heading text-lg text-gray-900 hover:bg-gray-50/50"
                        >
                            <span>{sop.title}</span>
                            <span className={`text-xl transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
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
            </div>
        </div>
    )
}