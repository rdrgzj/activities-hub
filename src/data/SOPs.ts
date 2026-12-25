import type { Guide } from "./guide";

export const intro = {
  title: "Standard Operating Procedures",
  description: "Step-by-step processes for all major logistics workflows. Click any SOP to expand.",
};

export const sopsList: Guide[] = [
  {
    title: "General Rules & Working Hours",
    content: {
      kind: "guide",
      content: {
        kind: "rules",
        items: [
          [
            { kind: "bold", content: "Official Working Hours:" },
            " Monday to Saturday, 7:00 AM – 10:00 PM.",
          ],
          "Avoid pinging fellow committee members in the Discord channel unless it is an urgent matter.",
          "You may send messages to the Committee Head from 10:00 PM onwards, but immediate replies are not guaranteed.",
          [
            { kind: "bold", content: "Primary Platform:" },
            " Discord is our main communication platform. Messenger can be used as a backup fallback platform.",
          ],
        ],
      },
    },
  },
  {
    title: "Tambayan Maintenance",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "General Cleaning (Monthly)" },
            {
              kind: "paragraph",
              content: "Executed once a month. Every member must attend at least half of the total general cleanings. The inventory forms must be updated during this cleaning frame.",
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Weekly Tambayan Cleaning" },
            {
              kind: "rules",
              items: [
                "Three members assigned per week.",
                [{ kind: "bold", content: "Friday Cleaners:" }, " Max of two members. "],
                [
                  { kind: "bold", content: "Whenever Cleaners:" },
                  " Remaining members can clean anytime from Mon–Thurs.",
                ],
                "Send the proof in the Discord thread upon completion.",
              ],
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Day-to-Day Maintenance" },
            {
              kind: "paragraph",
              content: "Keep items in proper places. Unplug all electronics before leaving. Empty the trash can whenever full.",
            },
          ],
        },
      ],
    },
  },
  {
    title: "Venue Reservations & Endorsements",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Booking Deadlines" },
            {
              kind: "paragraph",
              content: "Secure Engineering spaces (DCS, Melchor Hall) at least 2 weeks ahead. For other UPD spaces, secure at least 3 weeks ahead since some of them tend to be more strict for organizations outside their department/college.",
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Urgency Tip" },
            {
              kind: "paragraph",
              content: "Offices answer slow on email. Call or visit in-person for quick responses.",
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Endorsements" },
            {
              kind: "paragraph",
              content: [
                "Some colleges require the endorsement of an org adviser before reserving a venue. For official endorsements, email Prof. Paul Rossener Regonia (",
                { kind: "contactEmail", content: "prregonia@dcs.upd.edu.ph" },
                ") or Prof. Henry Adorna (",
                { kind: "contactEmail", content: "hnadorna@up.edu.ph" },
                ").",
              ],
            },
          ],
        },
        {
          kind: "callout",
          content: [
            "Note: You may use the",
            " ",
            { kind: "link", url: "/venues", content: "Venues" },
            " ",
            "page for your reference regarding the reservation guidelines in different colleges.",
          ],
        },
      ],
    },
  },
  {
    title: "Email",
    content: {
      kind: "procedure",
      content: {
        kind: "rules",
        items: [
          "Kindly use the Activities Committee's email address for all org-related logistics communications.",
          "Follow standard email etiquette. Update the email signature before sending. Label emails with relevant tags.",
          [
            "Strictly send an email during ",
            { kind: "bold", content: "office hours:" },
            " 8:00 AM - 5:00 PM",
          ],
        ],
      },
    },
  },
  {
    title: "Procurement of Materials",
    content: {
      kind: "procedure",
      content: {
        kind: "rules",
        items: [
          "Use the Logistics Procurement Template as your main tracker for your respective team’s logistical needs.",
          [
            "Kindly Make a Copy of the Template Sheet and rename it to your respective team/event’s name (e.g., ",
            { kind: "code", content: "Halloween Party - Recre Team" },
            ").",
          ],
          "Move the sheet to your team’s folder for easy access. Insert the link of receipt images in the Receipts Section for reimbursement.",
          [
            { kind: "bold", content: "TAOB Protocol:" },
            " Team > Acti > Org > Buy. Check with your team first, then fellow Acti members, then ask on Discord (",
            { kind: "code", content: "genchat" },
            "/",
            { kind: "code", content: "general-lf" },
            "). If all choices fail, buy the item (consult with Finance Managers regarding the budget first).",
          ],
        ],
      },
    },
  },
  {
    title: "Reimbursement",
    content: {
      kind: "procedure",
      content: {
        kind: "rules",
        items: [
          "Before making any purchases, make sure that it is cleared with the team's Finance Manager.",
          "Ensure that the budget proposal is agreed upon with your respective Finance Managers before procuring materials to avoid conflicts.",
          "Refer to Finance’s SOPs for this semester for their budget proposal and reimbursement guidelines.",
        ],
      },
    },
  },
  {
    title: "Tech Management (PASALO)",
    content: {
      kind: "guide",
      content: [
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Slides Protocol" },
            {
              kind: "paragraph",
              content: "Use Extended Display settings for projector screens. Read through the event scripts and slide layouts ahead of time.",
            },
          ],
        },
        {
          kind: "section",
          content: [
            { kind: "subheading", content: "Pasalo Rules" },
            {
              kind: "paragraph",
              content: [
                "If you cannot make your assigned event slot, notify the head at least 1 day prior and find an available substitute. Substitutes are rewarded with ",
                { kind: "bold", content: "SUGAR points" },
                " to reduce renewal fees next term.",
              ],
            },
          ],
        },
      ],
    },
  },
];

export const reminders = {
  title: "Important Reminders",
  groups: [
    {
      title: "Organization",
      items: [
        "Always try to make the Tambayan, or anywhere with CURSOR members a fun and safe space.",
        "If possible, take care of your fellow members especially outside (and especially when drinking).",
        "Try and be the first person to reach out! Make sure everybody feels involved in the Tambayan or in different org activities.",
        "Let’s try and really bond as a Committee so we can set an example for the rest of the org. Actigang!",
      ],
    },
    {
      title: "Self-Care",
      items: [
        "Don’t be afraid to reach out, especially when you have questions or concerns!",
        "Always prioritize your personal well-being, but please try to inform your Committee and team members regarding any such issues.",
      ],
    },
  ],
  note: "This is a safe space for all. Let’s all be willing to hear everyone's suggestions and/or concerns.",
};
