import { useState, useRef } from "react";

interface Venue {
    id: string;
    title: string;
    content: React.ReactNode;
}

export default function Venues() {
    const [activeVenue, setActiveVenue] = useState<string>("balay-kalinaw");
    const containerRef = useRef<HTMLDivElement | null>(null);

    const handleSelectVenue = (id: string) => {
        setActiveVenue(id);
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

    const venueList: Venue[] = [
        {
            id: "balay-kalinaw",
            title: "Balay Kalinaw",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Who Can Avail?</h4>
                        <p className="mb-2">This service may be availed by:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Current UP Faculty, Students, and Staff</li>
                            <li>Government Agencies</li>
                            <li>NGOs, Foundations, and Associations that are SEC registered and up to date</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process (As of 2024)</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Write a Letter of Request</strong>
                                <p className="mt-1">Indicate the following details:</p>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Date of the event</li>
                                    <li>Function/activity</li>
                                    <li>Number of persons/attendees</li>
                                </ul>
                                <p className="mt-2 font-medium">Address the letter to:</p>
                                <p className="italic">
                                    DR. RAQUEL B. FLORENDO<br />
                                    Vice Chancellor for Planning and Development<br />
                                    University of the Philippines
                                </p>
                            </li>
                            <li>
                                <strong>Wait for Request Approval</strong>
                                <p className="mt-1">The Office will review and approve your request.</p>
                            </li>
                            <li>
                                <strong>Accomplish the Reservation Form</strong>
                                <p className="mt-1">Once approved, accomplish the pre-numbered Reservation Form and review/accept the prescribed Terms & Conditions.</p>
                            </li>
                            <li>
                                <strong>Submit Supporting Documents</strong>
                                <p className="mt-1">Provide a complete/detailed list of equipment to be used during the event, including number of pieces and wattage of each equipment. Submit the form along with all supporting documents.</p>
                            </li>
                            <li>
                                <strong>Pay the Fees</strong>
                                <p className="mt-1">Pay the Statement of Account for the reservation fee/full payment at the UPD Cash Office, then provide a copy of the Proof of Payment to Balay Kalinaw.</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facility Rates</h4>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg mt-2">
                            <table className="w-full text-left border-collapse text-xs md:text-sm">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="p-2 border-r border-gray-200" rowSpan={2}>Facility / Rate Type</th>
                                        <th className="p-2 border-r border-gray-200 text-center" colSpan={2}>Official University Events (Discounted UP Rate)</th>
                                    </tr>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-xs">
                                        <th className="p-2 border-r border-gray-200 text-center">Non-Aircon</th>
                                        <th className="p-2 text-center">With Aircon</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Conference Hall & Seminar Rooms A & B <span className="font-normal text-xs text-gray-500">(Capacity: 150 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱3,080</td>
                                        <td className="p-2 text-center">₱6,160</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱616</td>
                                        <td className="p-2 text-center">₱1,232</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱6,160</td>
                                        <td className="p-2 text-center font-medium">₱12,320</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Conference Hall <span className="font-normal text-xs text-gray-500">(Capacity: 100 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱1,760</td>
                                        <td className="p-2 text-center">₱3,520</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱352</td>
                                        <td className="p-2 text-center">₱704</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱3,520</td>
                                        <td className="p-2 text-center font-medium">₱7,040</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Dining Room (Non-Aircon) <span className="font-normal text-xs text-gray-500">(Capacity: 70 persons, tables and chairs included)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center" colSpan={2}>₱1,584</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center" colSpan={2}>₱317</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium" colSpan={2}>₱3,170</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Seminar Rooms A & B Combined <span className="font-normal text-xs text-gray-500">(Capacity: 50 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱1,408</td>
                                        <td className="p-2 text-center">₱2,640</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱282</td>
                                        <td className="p-2 text-center">₱528</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱2,820</td>
                                        <td className="p-2 text-center font-medium">₱5,280</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Seminar Room C <span className="font-normal text-xs text-gray-500">(Capacity: 20-40 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱1,408</td>
                                        <td className="p-2 text-center">₱1,760</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱282</td>
                                        <td className="p-2 text-center">₱352</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱2,820</td>
                                        <td className="p-2 text-center font-medium">₱3,520</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Seminar Room A or B <span className="font-normal text-xs text-gray-500">(Capacity: 10-15 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱704</td>
                                        <td className="p-2 text-center">₱1,320</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱141</td>
                                        <td className="p-2 text-center">₱264</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱1,410</td>
                                        <td className="p-2 text-center font-medium">₱2,640</td>
                                    </tr>

                                    <tr className="bg-gray-50 font-semibold">
                                        <td className="p-2 border-r border-gray-200" colSpan={3}>Seminar Room D <span className="font-normal text-xs text-gray-500">(Capacity: 10-15 persons)</span></td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">First 3 Hours</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱616</td>
                                        <td className="p-2 text-center">₱1,232</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4">Succeeding Hr.</td>
                                        <td className="p-2 border-r border-gray-200 text-center">₱123</td>
                                        <td className="p-2 text-center">₱247</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200 pl-4 font-medium">8AM-5PM Rate</td>
                                        <td className="p-2 border-r border-gray-200 text-center font-medium">₱1,230</td>
                                        <td className="p-2 text-center font-medium">₱2,470</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>Phone / Trunkline:</strong> 8981-8500 local 4407 to 4408</p>
                        <p><strong>Email:</strong> upbalayinternasyonal.upd@up.edu.ph</p>
                    </div>
                </div>
            ),
        },
        {
            id: "dcs",
            title: "DCS",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Check Venue Availability</strong>
                                <p className="mt-1">Inquire about the availability of your chosen venue on your preferred date via email: <strong>jgmartinez1@up.edu.ph</strong></p>
                            </li>
                            <li>
                                <strong>Secure the Reservation Form</strong>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Get a physical copy of the form from the Admin Room (Room 300), OR</li>
                                    <li>Use the <a href="https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">digital copy</a> available in the Drive.</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Fill Up the Form</strong>
                                <p className="mt-1">Complete all required details on the reservation form.</p>
                            </li>
                            <li>
                                <strong>Secure Signatures</strong>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Have the form signed by the Org President.</li>
                                    <li>Have the form signed by the Org Adviser (can be done via email or physically.)</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Submit the DCS Helpdesk Form</strong>
                                <p className="mt-1">Link to the form:</p>
                                <p className="mt-1">
                                    <a href="https://docs.google.com/forms/d/e/1FAIpQLSfVzYuI5-Mes6rDvMorsf-ZF_bnxY0ZRD8ffLjZrazO2j7XtA/viewform" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline break-all">
                                        DCS Helpdesk Form
                                    </a>
                                </p>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Go to the DCS Helpdesk Form and choose the <strong>Facilities Rental</strong> category.</li>
                                    <li>Include all necessary details in the description.</li>
                                    <li>Submit the form.</li>
                                </ul>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facilities</h4>
                        <p className="text-gray-600 text-xs italic">For specific rooms and rates, please refer to page 2 of the <a href="https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">DCS Form</a>.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>For availability inquiries:</strong> jgmartinez1@up.edu.ph</p>
                        <p><strong>For other concerns:</strong> DCS Helpdesk (Facilities Rental category)</p>
                    </div>
                </div>
            ),
        },
        {
            id: "ice",
            title: "Institute of Civil Engineering",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Check Venue Availability</strong>
                                <p className="mt-1">Inquire about the availability of your chosen venue on your preferred date via email: <strong>ice.upd@up.edu.ph</strong></p>
                                <p className="mt-1 text-gray-600 text-xs">Include your preferred date, time, estimated number of participants, and venue choice (e.g., ICE Theater, Conference Room).</p>
                            </li>
                            <li>
                                <strong>Prepare and Submit Requirements</strong>
                                <p className="mt-1">Submit the following documents to reserve a venue at ICE:</p>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>
                                        <strong>Request Letter:</strong> Addressed to Dr. Jose Regin F. Regidor (ICE Director), signed by your adviser. 
                                        (<a href="#" className="text-blue-600 underline">UP CURSOR Letter Template</a>)
                                    </li>
                                    <li>
                                        <strong>Approved Field Activity Form: </strong> 
                                        <a href="https://bit.ly/SubmitAAF" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Approved Activity Approval Form</a>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <strong>Wait for Confirmation</strong>
                                <p className="mt-1">Wait for confirmation before proceeding with your event.</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facilities</h4>
                        <p className="text-gray-600 text-xs italic">For specific rooms and rates, please refer to the <a href="https://ice.upd.edu.ph/citizens-charter/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Citizen's Charter</a>.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>Email:</strong> ice.upd@up.edu.ph</p>
                    </div>
                </div>
            ),
        },
        {
            id: "melchor-hall",
            title: "Melchor Hall",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Check Venue Availability:</strong> Send an email to{" "}
                                <span 
                                    style={{ 
                                        wordBreak: "break-all", 
                                        overflowWrap: "break-word",
                                        fontWeight: "bold"
                                    }}
                                >
                                    enggreservation.melchorhall@coe.upd.edu.ph
                                </span>{" "}
                                to inquire about availability.
                            </li>
                            <li>
                                <strong>Submit Reservation Requirements:</strong> Submit your reservation at least 1 week before the event. Address your request letter/permit to the appropriate official:
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li><strong>Dr. Menandro S. Berana:</strong> Engineering Orgs/Fraternities, Faculty, Students/Student Council, Staff/personnel based at Melchor Hall</li>
                                    <li><strong>Dr. Maria Antonia N. Tanchuling:</strong> Non-Engineering Orgs/Fraternities, Faculty, Staff, Students, and other stakeholders outside Engineering/UPD</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Prepare and Submit Documents (as applicable):</strong>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Request letter/permit with signature and contact number</li>
                                    <li>Faculty Adviser's endorsement or College Secretary's endorsement</li>
                                    <li>Activity Request Form (for Non-Engineering Orgs/Frats)</li>
                                    <li>Equipment details (list, time/date of use, quantity — electricity fees apply for own equipment)</li>
                                    <li>Layout for lobby use (2nd & 3rd Floor; provide your own panel boards)</li>
                                    <li>List of players/participants/attendees</li>
                                    <li>CHAC details (scoreboard, college audio, or own audio)</li>
                                    <li>Lobby and Foyer use details for exhibits, stalls, or catering</li>
                                    <li>Tarpaulin/Banner sample (maximum size: 3ft x 5ft)</li>
                                    <li>Gate opening details (if applicable)</li>
                                    <li>Concessionaires list (for Eng'g Lawn events)</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Pay the Fees:</strong> Pay at least 3 days before the event, or pay immediately to officially secure the venue.
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facilities</h4>
                        <p className="text-gray-600 text-xs italic">For specific rooms and rates, please refer to the <a href="https://drive.google.com/file/d/115uTGKOCYm-jEsJCXchhXXhg8t903CNW/view" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Melchor Hall Facilities Rates</a>.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Conditions and Restrictions</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>On-going classes will not be disturbed by noise.</li>
                            <li>The facility must be kept clean and orderly.</li>
                            <li><strong>Eating and drinking are strictly prohibited</strong> inside the Engineering Theater and rooms.</li>
                            <li>Sitting on armrests of chairs is strictly prohibited.</li>
                            <li>Any damage to College property will be shouldered by the user.</li>
                            <li>Academic activities of the College of Engineering take precedence over all activities.</li>
                            <li>Streamers and posters must be placed only in designated places.</li>
                            <li>Sets, props, and paraphernalia must be removed immediately after use.</li>
                            <li>Panel boards must be of suitable quality; the Foyer must remain free of obstructions.</li>
                            <li>The College reserves the right to cancel or disapprove requests if conditions are violated.</li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>Email:</strong>{" "}
                            <span 
                                style={{ 
                                    wordBreak: "break-all", 
                                    overflowWrap: "break-word",
                                }}
                            >
                                enggreservation.melchorhall@coe.upd.edu.ph
                            </span>
                        </p>
                    </div>

                    {/* NOTES BY RENZO PANGAN */}
                    <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-3">
                        <h4 className="font-semibold text-base text-amber-900">Notes</h4>
                        <p className="text-xs text-amber-800 italic">By Renzo Pangan (Activities Committee Head 2425)</p>
                        
                        <p className="text-sm text-gray-700">
                            Based on experience, reserving venues in Melchor Hall can be challenging. Often, after completing all documentation, securing the faculty adviser's endorsement, and submitting the paperwork, you may be informed that the venue has already been reserved. This requires restarting the documentation and signature process, leading to unnecessary delays.
                        </p>

                        <div className="pt-2 border-t border-amber-200/60">
                            <h5 className="font-semibold text-sm text-amber-900 mb-1">Recommendations:</h5>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700">
                                <li>
                                    Before drafting or processing the final paperwork, reach out to the office via email, call, or a physical visit to pencil book the room while your formal documents are being prepared.
                                </li>
                                <li>
                                    Identify your top 3 preferred rooms or venues in Melchor Hall.
                                </li>
                                <li>
                                    Prepare complete sets of required documents for all three choices in advance.
                                </li>
                                <li>
                                    Have your faculty adviser sign all three versions of the endorsement letters simultaneously.
                                </li>
                                <li>
                                    Submit your primary choice first. If unavailable, your alternative documents will already be prepared for immediate submission, significantly minimizing scheduling delays.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            id: "palma-hall",
            title: "Palma Hall",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Check Availability</strong>
                                <p className="mt-1">Contact the Computer Lab (PH 115/117) to check slots and make a tentative reservation.</p>
                            </li>
                            <li>
                                <strong>Fill Out Forms</strong>
                                <p className="mt-1">Complete the <a href="https://kssp.upd.edu.ph/images/Facilities/PH400_Reservation_form_40.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Reservation Form</a>.</p>
                            </li>
                            <li>
                                <strong>Draft Request Letter</strong>
                                <p className="mt-1">Prepare a letter addressed to the coordinator, Dr. Jake Cadag, requesting use of the room.</p>
                            </li>
                            <li>
                                <strong>Secure Signatures</strong>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Have your organization's advisor sign the <strong>reservation form</strong>.</li>
                                    <li>Have your organization's advisor sign the <strong>request letter</strong>.</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Submit Documents</strong>
                                <p className="mt-1">Drop off physical copies of both signed documents at the Palma Hall Computer Lab (PH 115/117).</p>
                            </li>
                            <li>
                                <strong>Make Payment</strong>
                                <p className="mt-1">Pay the required fees at the UPD Cash Office (located near Area 2).</p>
                            </li>
                            <li>
                                <strong>Confirm Reservation</strong>
                                <p className="mt-1">Return to the Computer Lab and show the staff your official receipt to finalize.</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>Email:</strong> <a href="mailto:complab@kssp.upd.edu.ph" className="text-blue-600 underline">complab@kssp.upd.edu.ph</a></p>
                        <p><strong>Phone:</strong> (+63 2) 89818500 local 2432/2433</p>
                        <p className="mt-1 text-xs text-gray-500">💡 Tip: Visit PH 115/117 directly if response times are slow.</p>
                    </div>
                </div>
            )
        },
        {
            id: "school-of-stats",
            title: "School of Statistics",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Send an Inquiry Email</strong> 
                                <p className="mt-1">Email <strong>stattrm.upd+reserve@up.edu.ph</strong> with the following details:</p>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li>Activity and its brief description</li>
                                    <li>Date and time of the activity</li>
                                    <li>Facilities you wish to rent</li>
                                    <li>Expected number of participants</li>
                                </ul>
                                <p className="mt-1 text-xs text-gray-500">You will receive a response confirming availability or unavailability.</p>
                            </li>
                            <li>
                                <strong>Pencil Booking (Optional)</strong>
                                <p className="mt-1">You may request a pencil booking for your preferred facilities.</p>
                                <p className="mt-1 text-xs text-amber-700 font-medium">⚠️ Pencil booking is not an official booking. You have a maximum of 3 days to confirm your reservation, otherwise the facility will be opened to others.</p>
                            </li>
                            <li>
                                <strong>Secure an Approved AAF (for UP Student Organizations)</strong>
                                <p className="mt-1">
                                    <a href="https://bit.ly/SubmitAAF" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-medium">Approved Activity Approval Form</a>
                                </p>
                            </li>
                            <li>
                                <strong>Confirm / Officially Book Your Reservation</strong>
                                <p className="mt-1">Reservations should be officially booked at least 10 working days before the start of the event.</p>
                            </li>
                            <li>
                                <strong>Pay the Required Fees</strong>
                                <ul className="list-disc pl-5 mt-1 space-y-1">
                                    <li><strong>Downpayment:</strong> Required upon official booking (amount not specified; confirm with the Office).</li>
                                    <li><strong>Full payment:</strong> Must be made at least 3 days before the activity. Failure to do so may hold the conduct of your activity.</li>
                                    <li>Provide the Office a copy of official receipts or deposit slips as proof of payment.</li>
                                </ul>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facilities</h4>
                        <p className="text-xs text-amber-700 font-medium mb-2">⚠️ Organizations unaffiliated with UP School of Statistics are NOT allowed to rent classrooms and computer laboratories.</p>
                        
                        <div className="overflow-x-auto border border-gray-200 rounded-lg mt-2">
                            <table className="w-full text-left border-collapse text-xs md:text-sm">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="p-2 border-r border-gray-200">Facility</th>
                                        <th className="p-2">Maximum Capacity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Auditorium</td>
                                        <td className="p-2">400 persons</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Lecture Halls (1 and 2)</td>
                                        <td className="p-2">100 persons</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Namerooms (Rooms 301 to 307)</td>
                                        <td className="p-2">40 persons</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">HyFlex Classrooms (Rooms 309, 431, 432)</td>
                                        <td className="p-2">40 persons</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200">Computer Laboratories (1 and 2) - with 30 computers</td>
                                        <td className="p-2">30 persons</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="mt-2 text-gray-600 text-xs italic">For specific rooms and rates, please refer to the <a href="https://drive.google.com/open?id=1HOdArzKrfI3kqYhtwky_7buZA03sB1H6&usp=drive_copy" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">School of Statistics Facility Rates</a>.</p>
                        <p className="text-gray-600 text-xs italic">For maintenance fees, please refer to the <a href="https://drive.google.com/file/d/1MwvQck7mVyOWdkf0KrmKJrG4X5JX951Y/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Maintenance Fees</a>.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Blackout Dates (Not Available for Rental)</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Registration period</li>
                            <li>First week of classes (per semester)</li>
                            <li>Last week of classes (per semester)</li>
                            <li>Final examinations week (per semester)</li>
                            <li>Last two weeks of December</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Rules and Regulations</h4>
                        <ul className="list-disc pl-5 space-y-1.5">
                            <li>Keep the venue clean and orderly.</li>
                            <li>Avoid generating noise that will disturb offices.</li>
                            <li>Take care of all properties — renters are responsible for damages to properties, equipment, furniture, and other facilities incurred during the rental.</li>
                            <li>Practice energy-saving habits — turn off lights when not in use, unplug unused devices, manage aircon use.</li>
                            <li>Eating and drinking are prohibited in the Auditorium — these shall be done in designated areas only. Alcoholic drinks and smoking are not allowed.</li>
                            <li>Only technicians or custodial workers should handle the operation of air conditioning, equipment, and other facilities.</li>
                            <li>Do not post announcements or decorations on walls, entrances, inside, or outside venues without prior approval. Streamers, posters, etc. should be in designated areas only. Double-sided tape is prohibited.</li>
                            <li>Prohibited items inside rooms: flammable/combustible liquids, hazardous chemicals, compressed gas cylinders, equipment under pressure/high temperature/high voltage, equipment with exposed parts, furniture with combustible materials, or any item that presents a fire or life safety hazard.</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Cancellation / Emergency</h4>
                        <p className="mb-1">In case of emergency, you may either:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Re-schedule your reservation to another date (subject to availability), or</li>
                            <li>Request a full refund of your downpayment.</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Ocular Inspection & Parking</h4>
                        <p><strong>Ocular Inspection:</strong> Allowed during office hours. Visit the UP School of Statistics Admin Office and look for Sir RR or Ate Liza.</p>
                        <p className="mt-2"><strong>Parking:</strong> Available on a first-come, first-served basis for faculty, staff, students, and clients. Participants may also use parking, subject to availability.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Liability & Right to Stop Activity</h4>
                        <p><strong>Liability:</strong> The School is not liable for any injury, damage, or loss resulting from or during the activity.</p>
                        <p className="mt-2"><strong>Right to Stop Activity:</strong> The School reserves the right to stop the activity if organizers fail to comply with the terms and conditions.</p>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>Email:</strong> <a href="mailto:stattrm.upd+reserve@up.edu.ph" className="text-blue-600 underline">stattrm.upd+reserve@up.edu.ph</a></p>
                        <p><strong>Phone:</strong> 8981-8500 loc. 3503/3504</p>
                    </div>
                </div>
            )
        },
        {
            id: "student-union",
            title: "Student Union Building (SUB)",
            content: (
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-semibold text-base mb-1">Reservation Process</h4>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Accomplish and Secure an Approved AAF (Activity Approval Form)</strong>
                                <p className="mt-1">Complete the Activity Approval Form and wait for it to be fully approved (signed) by OSPA.</p>
                                <p className="mt-1">
                                    <a href="https://bit.ly/SubmitAAF" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                                        Activity Approval Form
                                    </a>
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">Note: An approved AAF is required before you can inquire about or reserve any SUB venue.</p>
                            </li>
                            <li>
                                <strong>Check Venue Availability</strong>
                                <p className="mt-1">Once you have your approved AAF, visit OSPA to inquire about your preferred date, time, venue, and expected number of participants. Prepare alternative dates in case your intended schedule is unavailable.</p>
                            </li>
                            <li>
                                <strong>Reserve Your Venue</strong>
                                <p className="mt-1">Present your approved AAF to OSPA and know full details (dates/times, expected pax, room type, and extra requests).</p>
                            </li>
                            <li>
                                <strong>Settle Outstanding Payments (if applicable)</strong>
                                <p className="mt-1">Pay custodian fees and/or equipment rental fees as needed.</p>
                            </li>
                            <li>
                                <strong>Obtain Your Venue Permit</strong>
                                <p className="mt-1">Once payment is settled, you will be permitted to use the venue.</p>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Facilities</h4>
                        <p className="mb-2">Available activity spaces in SUB:</p>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg mt-2">
                            <table className="w-full text-left border-collapse text-xs md:text-sm">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="p-2 border-r border-gray-200">Floor</th>
                                        <th className="p-2 border-r border-gray-200">Room</th>
                                        <th className="p-2">Capacity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Grounds / Upper Ground / Lower Ground</td>
                                        <td className="p-2 border-r border-gray-200"><em>(open area)</em></td>
                                        <td className="p-2">-</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">3rd Floor</td>
                                        <td className="p-2 border-r border-gray-200">Meeting Room</td>
                                        <td className="p-2">up to 15 pax</td>
                                    </tr>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">3rd Floor</td>
                                        <td className="p-2 border-r border-gray-200">Alcantara Hall</td>
                                        <td className="p-2">up to 80 pax</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200">4th Floor</td>
                                        <td className="p-2 border-r border-gray-200">Activity Rooms</td>
                                        <td className="p-2">40–60 pax</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Rental Rates</h4>
                        <p className="font-medium text-xs text-gray-600 mb-2">Custodian Fee (for activities beyond 4:00 PM — No custodian fee for activities before 4:00 PM)</p>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg mb-4">
                            <table className="w-full text-left border-collapse text-xs md:text-sm">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="p-2 border-r border-gray-200">Venue</th>
                                        <th className="p-2">Rate (for students)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Meeting Room / Activity Rooms</td>
                                        <td className="p-2">₱75 / hour</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200">Alcantara Hall</td>
                                        <td className="p-2">₱225 / hour</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="font-medium text-xs text-gray-600 mb-2">Equipment Rental (Optional)</p>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg">
                            <table className="w-full text-left border-collapse text-xs md:text-sm">
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="p-2 border-r border-gray-200">Equipment</th>
                                        <th className="p-2">Rate</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100">
                                        <td className="p-2 border-r border-gray-200">Projector</td>
                                        <td className="p-2">₱350 for first 3 hours + ₱50 for every succeeding hour</td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r border-gray-200">Sound System (speaker + mic)</td>
                                        <td className="p-2">₱500 for first 3 hours + ₱50 for every succeeding hour</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Time of Use / Availability</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>
                                <strong>Weekday Event:</strong> After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.
                            </li>
                            <li>
                                <strong>Weekend Events:</strong> Can be accommodated depending on your time requirement and the availability of the venue.
                            </li>
                        </ul>
                        <p className="mt-2">Mondays to Saturdays – 8:00 AM to 8:00 PM <br /><em className="text-xs text-gray-500">Closed on Sundays and Holidays</em></p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-base mb-1">Reminders</h4>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Your approved AAF is not an automatic reservation; you must still secure a venue through OSPA.</li>
                            <li>Please understand if you are unable to secure a room (availability is not guaranteed).</li>
                            <li>Avoid room hoarding, be mindful of your room use hours.</li>
                            <li>Include ingress and egress time in your reservation.</li>
                            <li>If you need to cancel, inform OSPA ahead of time.</li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-gray-700">
                        <h4 className="font-semibold text-gray-800 mb-1 text-base">Contact Information</h4>
                        <p><strong>📍 OSPA Office:</strong> Student Union Building</p>
                        <p><strong>Reservation FAQs:</strong> <a href="http://bit.ly/OSPAFAQs" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">bit.ly/OSPAFAQs</a></p>
                    </div>
                </div>
            )
        },
    ];

    const currentVenue = venueList.find((v) => v.id === activeVenue) || venueList[0];

    return (
        <div ref={containerRef} className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-8 text-left mb-5 w-full overflow-x-hidden">
            {/* FIXED TOP HEADER / NAVIGATION BAR */}
            <div className="sticky top-0 z-40 backdrop-blur-md pt-3 pb-3 border-b-2 border-black mb-6 -mx-4 px-4 md:mx-0 md:px-0">
                <h1 className="text-lg md:text-3xl font-heading font-brand-black tracking-tight mb-1">
                    Venue Reservation Guidelines
                </h1>
                <p className="text-xs md:text-sm text-brand-black-50 mb-3">
                    How to reserve and what to prepare in different UPD buildings.
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5 px-0.5">
                    <span className="italic flex items-center gap-1 text-[11px] text-gray-400">
                        Scroll right for more buildings ➔
                    </span>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {venueList.map((venue) => (
                        <button
                            key={venue.id}
                            onClick={() => handleSelectVenue(venue.id)}
                            className={`whitespace-nowrap flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium border-2 border-black transition-all cursor-pointer ${
                                activeVenue === venue.id
                                    ? "bg-zinc-900 text-white shadow-[0_2px_0_0_rgba(0,0,0,1)]"
                                    : "bg-white text-black hover:bg-gray-100"
                            }`}
                        >
                            {venue.title}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white border-2 border-black rounded-[1.25rem] p-4 md:p-8 text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]">
                <h2 className="text-base md:text-2xl font-heading font-bold border-b-2 border-black pb-2 md:pb-3 mb-4">
                    {currentVenue.title}
                </h2>
                <div>
                    {currentVenue.content}
                </div>
            </div>

            <div className="mt-12 text-sm text-gray-500 border-t border-gray-200 pt-6">
                <p>
                    👑 Venue guidelines lovingly compiled across generations — from Renzo Pangan 
                    (Activities Committee Head '24–'25) to Angela Macuha (Activities Committee Head '25–'26), and now to Jana Rodriguez (Activities Committee Head '26–'27).
                    We stand on the shoulders of overworked Sexies 💚
                </p>
            </div>
        </div>
    );
}