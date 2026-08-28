import signature from '../assets/signature.png';

export default function Emails() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-8 text-left mb-5">
            <h1 className="text-3xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
                Email Guidelines
            </h1>
            <p className="text-base md:text-xl text-brand-black-50 max-w-2xl">
                Proper format and template for all official correspondence.
            </p>
            
            <div>
                <h2 className="text-2xl font-heading text-brand-black mt-10 mb-2">
                Email Template
                </h2>
                <div className="bg-white border-2 border-black rounded-[1.25rem] p-4 md:p-8 text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]">
                    <div>
                        <p className="text-gray-500 mb-1">Subject Line</p>
                        <p className="text-brand-black text-xs md:text-sm border border-gray-500 rounded p-3">
                            [UP CURSOR] <span className=" text-brand-red">{'{Briefly state the purpose of email}'}</span>
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500 mt-5 mb-1">Body</p>
                        <div className="text-brand-black text-xs md:text-sm border border-gray-500 rounded p-3 whitespace-pre-line leading-relaxed">
                        Good day, <span className="text-brand-red">{'{Name of Recipient / Office / Organization}'}</span>,
                        <br /><br />
                        I am writing on behalf of the UP CURSOR to <span className="text-brand-red">{'{state your main purpose clearly and concisely, e.g., inquire about..., coordinate regarding..., follow up on...}'}</span>.
                        <br /><br />
                        <span className="text-brand-red">{'{Provide necessary details such as date of event, number of attendees, or any relevant details. Keep it brief and easy to read.}'}</span>
                        <br /><br />
                        <span className="text-brand-red">{'{Include the request to use necessary equipments such as projectors, sound systems, etc.}'}</span>
                        <br /><br />
                        <span className="text-brand-red">{'{Mention any attached files if applicable.}'}</span>
                        <br /><br />
                        We look forward to hearing from you. Thank you very much!
                        <br /><br />
                        Regards,
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-heading text-brand-black mt-10 mb-2">
                Reminders
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-lg text-brand-black leading-relaxed">
                    <li>Don't forget to change the details of the email signature at the end of your email.</li>
                    <div className="mb-6">
                        <img 
                            src={signature} 
                            alt="Email Signature Example" 
                            className="w-100 h-auto border border-gray-300 rounded-xl shadow-sm object-contain"
                        />
                    </div>
                    <li>Ensure that all bracketed template text <code>{'{like this}'}</code> is filled out and the curly braces are removed prior to sending.</li>
                    <li>Attach any necessary files or endorsement documents referenced in the body of the email.</li>
                    <li>Label the email with relevant tags.</li>
                </ul>
            </div>

        </div>
    )
}