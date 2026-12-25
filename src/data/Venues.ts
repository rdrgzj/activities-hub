import type { Guide } from "./guide";

export const intro = {
  title: "Venue Reservation Guidelines",
  description: "How to reserve and what to prepare in different UPD buildings.",
  hint: "Scroll right for more buildings ➔",
  credits: "Venue guidelines lovingly compiled across generations — from Renzo Pangan (Activities Committee Head '24–'25) to Angela Macuha (Activities Committee Head '25–'26), and now to Jana Rodriguez (Activities Committee Head '26–'27). We stand on the shoulders of overworked Sexies 💚",
};

export const venueList: (Guide & { id: string })[] = [
  {
    id: "balay-kalinaw",
    title: "Balay Kalinaw",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Who Can Avail?" },
            { kind: "lead", content: "This service may be availed by:" },
            {
              kind: "bullets",
              items: [
                "Current UP Faculty, Students, and Staff",
                "Government Agencies",
                "NGOs, Foundations, and Associations that are SEC registered and up to date",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process (As of 2024)" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Write a Letter of Request" },
                  { kind: "detail", content: "Indicate the following details:" },
                  {
                    kind: "requirements",
                    items: ["Date of the event", "Function/activity", "Number of persons/attendees"],
                  },
                  { kind: "label", content: "Address the letter to:" },
                  {
                    kind: "address",
                    content: [
                      "DR. RAQUEL B. FLORENDO",
                      "\n",
                      "Vice Chancellor for Planning and Development",
                      "\n",
                      "University of the Philippines",
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Wait for Request Approval" },
                  { kind: "detail", content: "The Office will review and approve your request." },
                ],
                [
                  { kind: "bold", content: "Accomplish the Reservation Form" },
                  {
                    kind: "detail",
                    content: "Once approved, accomplish the pre-numbered Reservation Form and review/accept the prescribed Terms & Conditions.",
                  },
                ],
                [
                  { kind: "bold", content: "Submit Supporting Documents" },
                  {
                    kind: "detail",
                    content: "Provide a complete/detailed list of equipment to be used during the event, including number of pieces and wattage of each equipment. Submit the form along with all supporting documents.",
                  },
                ],
                [
                  { kind: "bold", content: "Pay the Fees" },
                  {
                    kind: "detail",
                    content: "Pay the Statement of Account for the reservation fee/full payment at the UPD Cash Office, then provide a copy of the Proof of Payment to Balay Kalinaw.",
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facility Rates" },
            {
              kind: "table",
              headers: [
                [
                  { content: "Facility / Rate Type", rowSpan: 2 },
                  { content: "Official University Events (Discounted UP Rate)", colSpan: 2 },
                ],
                ["Non-Aircon", "With Aircon"],
              ],
              rows: [
                [
                  {
                    content: [
                      "Conference Hall & Seminar Rooms A & B ",
                      { kind: "capacity", content: "(Capacity: 150 persons)" },
                    ],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱3,080", "₱6,160"],
                [{ content: "Succeeding Hr.", rate: true }, "₱616", "₱1,232"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱6,160", total: true },
                  { content: "₱12,320", total: true },
                ],
                [
                  {
                    content: ["Conference Hall ", { kind: "capacity", content: "(Capacity: 100 persons)" }],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱1,760", "₱3,520"],
                [{ content: "Succeeding Hr.", rate: true }, "₱352", "₱704"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱3,520", total: true },
                  { content: "₱7,040", total: true },
                ],
                [
                  {
                    content: [
                      "Dining Room (Non-Aircon) ",
                      {
                        kind: "capacity",
                        content: "(Capacity: 70 persons, tables and chairs included)",
                      },
                    ],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, { content: "₱1,584", colSpan: 2 }],
                [{ content: "Succeeding Hr.", rate: true }, { content: "₱317", colSpan: 2 }],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱3,170", colSpan: 2, total: true },
                ],
                [
                  {
                    content: [
                      "Seminar Rooms A & B Combined ",
                      { kind: "capacity", content: "(Capacity: 50 persons)" },
                    ],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱1,408", "₱2,640"],
                [{ content: "Succeeding Hr.", rate: true }, "₱282", "₱528"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱2,820", total: true },
                  { content: "₱5,280", total: true },
                ],
                [
                  {
                    content: ["Seminar Room C ", { kind: "capacity", content: "(Capacity: 20-40 persons)" }],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱1,408", "₱1,760"],
                [{ content: "Succeeding Hr.", rate: true }, "₱282", "₱352"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱2,820", total: true },
                  { content: "₱3,520", total: true },
                ],
                [
                  {
                    content: ["Seminar Room A or B ", { kind: "capacity", content: "(Capacity: 10-15 persons)" }],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱704", "₱1,320"],
                [{ content: "Succeeding Hr.", rate: true }, "₱141", "₱264"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱1,410", total: true },
                  { content: "₱2,640", total: true },
                ],
                [
                  {
                    content: ["Seminar Room D ", { kind: "capacity", content: "(Capacity: 10-15 persons)" }],
                    colSpan: 3,
                  },
                ],
                [{ content: "First 3 Hours", rate: true }, "₱616", "₱1,232"],
                [{ content: "Succeeding Hr.", rate: true }, "₱123", "₱247"],
                [
                  { content: "8AM-5PM Rate", total: true, rate: true },
                  { content: "₱1,230", total: true },
                  { content: "₱2,470", total: true },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Time of Use / Availability" },
            {
              kind: "bullets",
              items: [
                [
                  { kind: "bold", content: "Weekday Event:" },
                  " After-office events (6:00 PM – 9:00 PM) can be accommodated to avoid disruptions with official University meetings and other office operations. Set-up can start at 4:00 PM.",
                ],
                [
                  { kind: "bold", content: "Weekend Events:" },
                  " Can be accommodated depending on your time requirement and the availability of the venue.",
                ],
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "Phone / Trunkline:" }, " 8981-8500 local 4407 to 4408"],
            },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "Email:" }, " upbalayinternasyonal.upd@up.edu.ph"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "dcs",
    title: "DCS",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Check Venue Availability" },
                  {
                    kind: "detail",
                    content: [
                      "Inquire about the availability of your chosen venue on your preferred date via email: ",
                      { kind: "bold", content: "jgmartinez1@up.edu.ph" },
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Secure the Reservation Form" },
                  {
                    kind: "requirements",
                    items: [
                      "Get a physical copy of the form from the Admin Room (Room 300), OR",
                      [
                        "Use the ",
                        {
                          kind: "link",
                          url: "https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=drive_link",
                          content: "digital copy",
                        },
                        " available in the Drive.",
                      ],
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Fill Up the Form" },
                  { kind: "detail", content: "Complete all required details on the reservation form." },
                ],
                [
                  { kind: "bold", content: "Secure Signatures" },
                  {
                    kind: "requirements",
                    items: [
                      "Have the form signed by the Org President.",
                      "Have the form signed by the Org Adviser (can be done via email or physically.)",
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Submit the DCS Helpdesk Form" },
                  { kind: "detail", content: "Link to the form:" },
                  {
                    kind: "detail",
                    content: {
                      kind: "link",
                      url: "https://docs.google.com/forms/d/e/1FAIpQLSfVzYuI5-Mes6rDvMorsf-ZF_bnxY0ZRD8ffLjZrazO2j7XtA/viewform",
                      content: "DCS Helpdesk Form",
                    },
                  },
                  {
                    kind: "requirements",
                    items: [
                      [
                        "Go to the DCS Helpdesk Form and choose the ",
                        { kind: "bold", content: "Facilities Rental" },
                        " category.",
                      ],
                      "Include all necessary details in the description.",
                      "Submit the form.",
                    ],
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facilities" },
            {
              kind: "footnote",
              content: [
                "For specific rooms and rates, please refer to page 2 of the ",
                {
                  kind: "link",
                  url: "https://drive.google.com/file/d/1AkPQEfg6Iz_U0L7tyY1WiFHc0KK0N99o/view?usp=drive_link",
                  content: "DCS Form",
                },
                ".",
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "For availability inquiries:" }, " jgmartinez1@up.edu.ph"],
            },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "For other concerns:" },
                " DCS Helpdesk (Facilities Rental category)",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "ice",
    title: "Institute of Civil Engineering",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Check Venue Availability" },
                  {
                    kind: "detail",
                    content: [
                      "Inquire about the availability of your chosen venue on your preferred date via email: ",
                      { kind: "bold", content: "ice.upd@up.edu.ph" },
                    ],
                  },
                  {
                    kind: "caption",
                    content: "Include your preferred date, time, estimated number of participants, and venue choice (e.g., ICE Theater, Conference Room).",
                  },
                ],
                [
                  { kind: "bold", content: "Prepare and Submit Requirements" },
                  {
                    kind: "detail",
                    content: "Submit the following documents to reserve a venue at ICE:",
                  },
                  {
                    kind: "requirements",
                    items: [
                      [
                        { kind: "bold", content: "Request Letter:" },
                        " Addressed to Dr. Jose Regin F. Regidor (ICE Director), signed by your adviser. (",
                        {
                          kind: "link",
                          url: "https://docs.google.com/document/d/1ug976-sDELDGHl2_juQdXaMMPVjOYoJrgf68gQEkPRo/edit?tab=t.0",
                          content: "UP CURSOR Letter Template",
                        },
                        ")",
                      ],
                      [
                        { kind: "bold", content: "Approved Field Activity Form: " },
                        {
                          kind: "link",
                          url: "https://bit.ly/SubmitAAF",
                          content: "Approved Activity Approval Form",
                        },
                      ],
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Wait for Confirmation" },
                  {
                    kind: "detail",
                    content: "Wait for confirmation before proceeding with your event.",
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facilities" },
            {
              kind: "footnote",
              content: [
                "For specific rooms and rates, please refer to the ",
                {
                  kind: "link",
                  url: "https://ice.upd.edu.ph/citizens-charter/",
                  content: "Citizen's Charter",
                },
                ".",
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            { kind: "paragraph", content: [{ kind: "bold", content: "Email:" }, " ice.upd@up.edu.ph"] },
          ],
        },
      ],
    },
  },
  {
    id: "melchor-hall",
    title: "Melchor Hall",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Check Venue Availability:" },
                  " Send an email to",
                  " ",
                  { kind: "primaryEmail", content: "enggreservation.melchorhall@coe.upd.edu.ph" },
                  " ",
                  "to inquire about availability.",
                ],
                [
                  { kind: "bold", content: "Submit Reservation Requirements:" },
                  " Submit your reservation at least 1 week before the event. Address your request letter/permit to the appropriate official:",
                  {
                    kind: "requirements",
                    items: [
                      [
                        { kind: "bold", content: "Dr. Menandro S. Berana:" },
                        " Engineering Orgs/Fraternities, Faculty, Students/Student Council, Staff/personnel based at Melchor Hall",
                      ],
                      [
                        { kind: "bold", content: "Dr. Maria Antonia N. Tanchuling:" },
                        " Non-Engineering Orgs/Fraternities, Faculty, Staff, Students, and other stakeholders outside Engineering/UPD",
                      ],
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Prepare and Submit Documents (as applicable):" },
                  {
                    kind: "requirements",
                    items: [
                      "Request letter/permit with signature and contact number",
                      "Faculty Adviser's endorsement or College Secretary's endorsement",
                      "Activity Request Form (for Non-Engineering Orgs/Frats)",
                      "Equipment details (list, time/date of use, quantity — electricity fees apply for own equipment)",
                      "Layout for lobby use (2nd & 3rd Floor; provide your own panel boards)",
                      "List of players/participants/attendees",
                      "CHAC details (scoreboard, college audio, or own audio)",
                      "Lobby and Foyer use details for exhibits, stalls, or catering",
                      "Tarpaulin/Banner sample (maximum size: 3ft x 5ft)",
                      "Gate opening details (if applicable)",
                      "Concessionaires list (for Eng'g Lawn events)",
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Pay the Fees:" },
                  " Pay at least 3 days before the event, or pay immediately to officially secure the venue.",
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facilities" },
            {
              kind: "footnote",
              content: [
                "For specific rooms and rates, please refer to the ",
                {
                  kind: "link",
                  url: "https://drive.google.com/file/d/115uTGKOCYm-jEsJCXchhXXhg8t903CNW/view",
                  content: "Melchor Hall Facilities Rates",
                },
                ".",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Conditions and Restrictions" },
            {
              kind: "bullets",
              items: [
                "On-going classes will not be disturbed by noise.",
                "The facility must be kept clean and orderly.",
                [
                  { kind: "bold", content: "Eating and drinking are strictly prohibited" },
                  " inside the Engineering Theater and rooms.",
                ],
                "Sitting on armrests of chairs is strictly prohibited.",
                "Any damage to College property will be shouldered by the user.",
                "Academic activities of the College of Engineering take precedence over all activities.",
                "Streamers and posters must be placed only in designated places.",
                "Sets, props, and paraphernalia must be removed immediately after use.",
                "Panel boards must be of suitable quality; the Foyer must remain free of obstructions.",
                "The College reserves the right to cancel or disapprove requests if conditions are violated.",
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Email:" },
                " ",
                { kind: "email", content: "enggreservation.melchorhall@coe.upd.edu.ph" },
              ],
            },
          ],
        },
        {
          kind: "notes",
          content: [
            { kind: "notesTitle", content: "Notes" },
            { kind: "footnote", content: "By Renzo Pangan (Activities Committee Head 2425)" },
            {
              kind: "paragraph",
              content: "Based on experience, reserving venues in Melchor Hall can be challenging. Often, after completing all documentation, securing the faculty adviser's endorsement, and submitting the paperwork, you may be informed that the venue has already been reserved. This requires restarting the documentation and signature process, leading to unnecessary delays.",
            },
            {
              kind: "noteGroup",
              content: [
                { kind: "noteTitle", content: "Recommendations:" },
                {
                  kind: "noteList",
                  items: [
                    "Before drafting or processing the final paperwork, reach out to the office via email, call, or a physical visit to pencil book the room while your formal documents are being prepared.",
                    "Identify your top 3 preferred rooms or venues in Melchor Hall.",
                    "Prepare complete sets of required documents for all three choices in advance.",
                    "Have your faculty adviser sign all three versions of the endorsement letters simultaneously.",
                    "Submit your primary choice first. If unavailable, your alternative documents will already be prepared for immediate submission, significantly minimizing scheduling delays.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "palma-hall",
    title: "Palma Hall",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Check Availability" },
                  {
                    kind: "detail",
                    content: "Contact the Computer Lab (PH 115/117) to check slots and make a tentative reservation.",
                  },
                ],
                [
                  { kind: "bold", content: "Fill Out Forms" },
                  {
                    kind: "detail",
                    content: [
                      "Complete the ",
                      {
                        kind: "link",
                        url: "https://kssp.upd.edu.ph/images/Facilities/PH400_Reservation_form_40.pdf",
                        content: "Reservation Form",
                      },
                      ".",
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Draft Request Letter" },
                  {
                    kind: "detail",
                    content: "Prepare a letter addressed to the coordinator, Dr. Jake Cadag, requesting use of the room.",
                  },
                ],
                [
                  { kind: "bold", content: "Secure Signatures" },
                  {
                    kind: "requirements",
                    items: [
                      [
                        "Have your organization's advisor sign the ",
                        { kind: "bold", content: "reservation form" },
                        ".",
                      ],
                      [
                        "Have your organization's advisor sign the ",
                        { kind: "bold", content: "request letter" },
                        ".",
                      ],
                    ],
                  },
                ],
                [
                  { kind: "bold", content: "Submit Documents" },
                  {
                    kind: "detail",
                    content: "Drop off physical copies of both signed documents at the Palma Hall Computer Lab (PH 115/117).",
                  },
                ],
                [
                  { kind: "bold", content: "Make Payment" },
                  {
                    kind: "detail",
                    content: "Pay the required fees at the UPD Cash Office (located near Area 2).",
                  },
                ],
                [
                  { kind: "bold", content: "Confirm Reservation" },
                  {
                    kind: "detail",
                    content: "Return to the Computer Lab and show the staff your official receipt to finalize.",
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Email:" },
                " ",
                {
                  kind: "link",
                  url: "mailto:complab@kssp.upd.edu.ph",
                  content: "complab@kssp.upd.edu.ph",
                },
              ],
            },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "Phone:" }, " (+63 2) 89818500 local 2432/2433"],
            },
            {
              kind: "caption",
              content: "💡 Tip: Visit PH 115/117 directly if response times are slow.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "school-of-stats",
    title: "School of Statistics",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  { kind: "bold", content: "Send an Inquiry Email" },
                  {
                    kind: "detail",
                    content: [
                      "Email ",
                      { kind: "bold", content: "stattrm.upd+reserve@up.edu.ph" },
                      " with the following details:",
                    ],
                  },
                  {
                    kind: "requirements",
                    items: [
                      "Activity and its brief description",
                      "Date and time of the activity",
                      "Facilities you wish to rent",
                      "Expected number of participants",
                    ],
                  },
                  {
                    kind: "caption",
                    content: "You will receive a response confirming availability or unavailability.",
                  },
                ],
                [
                  { kind: "bold", content: "Pencil Booking (Optional)" },
                  {
                    kind: "detail",
                    content: "You may request a pencil booking for your preferred facilities.",
                  },
                  {
                    kind: "advisory",
                    content: "⚠️ Pencil booking is not an official booking. You have a maximum of 3 days to confirm your reservation, otherwise the facility will be opened to others.",
                  },
                ],
                [
                  { kind: "bold", content: "Secure an Approved AAF (for UP Student Organizations)" },
                  {
                    kind: "detail",
                    content: {
                      kind: "link",
                      url: "https://bit.ly/SubmitAAF",
                      content: "Approved Activity Approval Form",
                    },
                  },
                ],
                [
                  { kind: "bold", content: "Confirm / Officially Book Your Reservation" },
                  {
                    kind: "detail",
                    content: "Reservations should be officially booked at least 10 working days before the start of the event.",
                  },
                ],
                [
                  { kind: "bold", content: "Pay the Required Fees" },
                  {
                    kind: "requirements",
                    items: [
                      [
                        { kind: "bold", content: "Downpayment:" },
                        " Required upon official booking (amount not specified; confirm with the Office).",
                      ],
                      [
                        { kind: "bold", content: "Full payment:" },
                        " Must be made at least 3 days before the activity. Failure to do so may hold the conduct of your activity.",
                      ],
                      "Provide the Office a copy of official receipts or deposit slips as proof of payment.",
                    ],
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facilities" },
            {
              kind: "advisory",
              content: "⚠️ Organizations unaffiliated with UP School of Statistics are NOT allowed to rent classrooms and computer laboratories.",
            },
            {
              kind: "table",
              headers: [["Facility", "Maximum Capacity"]],
              rows: [
                ["Auditorium", "400 persons"],
                ["Lecture Halls (1 and 2)", "100 persons"],
                ["Namerooms (Rooms 301 to 307)", "40 persons"],
                ["HyFlex Classrooms (Rooms 309, 431, 432)", "40 persons"],
                ["Computer Laboratories (1 and 2) - with 30 computers", "30 persons"],
              ],
            },
            {
              kind: "footnote",
              content: [
                "For specific rooms and rates, please refer to the ",
                {
                  kind: "link",
                  url: "https://drive.google.com/open?id=1HOdArzKrfI3kqYhtwky_7buZA03sB1H6&usp=drive_copy",
                  content: "School of Statistics Facility Rates",
                },
                ".",
              ],
            },
            {
              kind: "footnote",
              content: [
                "For maintenance fees, please refer to the ",
                {
                  kind: "link",
                  url: "https://drive.google.com/file/d/1MwvQck7mVyOWdkf0KrmKJrG4X5JX951Y/view?usp=drive_link",
                  content: "Maintenance Fees",
                },
                ".",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Blackout Dates (Not Available for Rental)" },
            {
              kind: "bullets",
              items: [
                "Registration period",
                "First week of classes (per semester)",
                "Last week of classes (per semester)",
                "Final examinations week (per semester)",
                "Last two weeks of December",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Rules and Regulations" },
            {
              kind: "bullets",
              items: [
                "Keep the venue clean and orderly.",
                "Avoid generating noise that will disturb offices.",
                "Take care of all properties — renters are responsible for damages to properties, equipment, furniture, and other facilities incurred during the rental.",
                "Practice energy-saving habits — turn off lights when not in use, unplug unused devices, manage aircon use.",
                "Eating and drinking are prohibited in the Auditorium — these shall be done in designated areas only. Alcoholic drinks and smoking are not allowed.",
                "Only technicians or custodial workers should handle the operation of air conditioning, equipment, and other facilities.",
                "Do not post announcements or decorations on walls, entrances, inside, or outside venues without prior approval. Streamers, posters, etc. should be in designated areas only. Double-sided tape is prohibited.",
                "Prohibited items inside rooms: flammable/combustible liquids, hazardous chemicals, compressed gas cylinders, equipment under pressure/high temperature/high voltage, equipment with exposed parts, furniture with combustible materials, or any item that presents a fire or life safety hazard.",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Cancellation / Emergency" },
            { kind: "paragraph", content: "In case of emergency, you may either:" },
            {
              kind: "bullets",
              items: [
                "Re-schedule your reservation to another date (subject to availability), or",
                "Request a full refund of your downpayment.",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Ocular Inspection & Parking" },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Ocular Inspection:" },
                " Allowed during office hours. Visit the UP School of Statistics Admin Office and look for Sir RR or Ate Liza.",
              ],
            },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Parking:" },
                " Available on a first-come, first-served basis for faculty, staff, students, and clients. Participants may also use parking, subject to availability.",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Liability & Right to Stop Activity" },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Liability:" },
                " The School is not liable for any injury, damage, or loss resulting from or during the activity.",
              ],
            },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Right to Stop Activity:" },
                " The School reserves the right to stop the activity if organizers fail to comply with the terms and conditions.",
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Email:" },
                " ",
                {
                  kind: "link",
                  url: "mailto:stattrm.upd+reserve@up.edu.ph",
                  content: "stattrm.upd+reserve@up.edu.ph",
                },
              ],
            },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "Phone:" }, " 8981-8500 loc. 3503/3504"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "student-union",
    title: "Student Union Building (SUB)",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reservation Process" },
            {
              kind: "steps",
              items: [
                [
                  {
                    kind: "bold",
                    content: "Accomplish and Secure an Approved AAF (Activity Approval Form)",
                  },
                  {
                    kind: "detail",
                    content: "Complete the Activity Approval Form and wait for it to be fully approved (signed) by OSPA.",
                  },
                  {
                    kind: "detail",
                    content: { kind: "link", url: "https://bit.ly/SubmitAAF", content: "Activity Approval Form" },
                  },
                  {
                    kind: "caption",
                    content: "Note: An approved AAF is required before you can inquire about or reserve any SUB venue.",
                  },
                ],
                [
                  { kind: "bold", content: "Check Venue Availability" },
                  {
                    kind: "detail",
                    content: "Once you have your approved AAF, visit OSPA to inquire about your preferred date, time, venue, and expected number of participants. Prepare alternative dates in case your intended schedule is unavailable.",
                  },
                ],
                [
                  { kind: "bold", content: "Reserve Your Venue" },
                  {
                    kind: "detail",
                    content: "Present your approved AAF to OSPA and know full details (dates/times, expected pax, room type, and extra requests).",
                  },
                ],
                [
                  { kind: "bold", content: "Settle Outstanding Payments (if applicable)" },
                  {
                    kind: "detail",
                    content: "Pay custodian fees and/or equipment rental fees as needed.",
                  },
                ],
                [
                  { kind: "bold", content: "Obtain Your Venue Permit" },
                  {
                    kind: "detail",
                    content: "Once payment is settled, you will be permitted to use the venue.",
                  },
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Facilities" },
            { kind: "lead", content: "Available activity spaces in SUB:" },
            {
              kind: "table",
              headers: [["Floor", "Room", "Capacity"]],
              rows: [
                [
                  "Grounds / Upper Ground / Lower Ground",
                  { content: { kind: "emphasis", content: "(open area)" } },
                  "-",
                ],
                ["3rd Floor", "Meeting Room", "up to 15 pax"],
                ["3rd Floor", "Alcantara Hall", "up to 80 pax"],
                ["4th Floor", "Activity Rooms", "40–60 pax"],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Rental Rates" },
            {
              kind: "caption",
              content: "Custodian Fee (for activities beyond 4:00 PM — No custodian fee for activities before 4:00 PM)",
            },
            {
              kind: "table",
              headers: [["Venue", "Rate (for students)"]],
              rows: [["Meeting Room / Activity Rooms", "₱75 / hour"], ["Alcantara Hall", "₱225 / hour"]],
            },
            { kind: "caption", content: "Equipment Rental (Optional)" },
            {
              kind: "table",
              headers: [["Equipment", "Rate"]],
              rows: [
                ["Projector", "₱350 for first 3 hours + ₱50 for every succeeding hour"],
                [
                  "Sound System (speaker + mic)",
                  "₱500 for first 3 hours + ₱50 for every succeeding hour",
                ],
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "heading", content: "Reminders" },
            {
              kind: "bullets",
              items: [
                "Your approved AAF is not an automatic reservation; you must still secure a venue through OSPA.",
                "Please understand if you are unable to secure a room (availability is not guaranteed).",
                "Avoid room hoarding, be mindful of your room use hours.",
                "Include ingress and egress time in your reservation.",
                "If you need to cancel, inform OSPA ahead of time.",
              ],
            },
          ],
        },
        {
          kind: "contact",
          content: [
            { kind: "contactTitle", content: "Contact Information" },
            {
              kind: "paragraph",
              content: [{ kind: "bold", content: "📍 OSPA Office:" }, " Student Union Building"],
            },
            {
              kind: "paragraph",
              content: [
                { kind: "bold", content: "Reservation FAQs:" },
                " ",
                { kind: "link", url: "http://bit.ly/OSPAFAQs", content: "bit.ly/OSPAFAQs" },
              ],
            },
          ],
        },
      ],
    },
  },
];
