import type { Guide } from "./guide";

export const intro = {
  title: "Frequently Asked Questions",
  description: "Quick answers to common logistics questions. Can't find what you need? Contact the Activities Head directly.",
};

export const questions: Guide[] = [
  {
    title: "What does the Activities Committee usually do?",
    content: [
      {
        kind: "paragraph",
        content: "Based on UP CURSOR's Organization Constitution, the Activities Committee:",
      },
      {
        kind: "duties",
        items: [
          "Handles logistical needs for all organization activities and events",
          "Manages social affairs such as team building and sports activities",
          "Enforces tambayan rules set by the University, College, and Executive Committee",
          "Safeguards all organization properties and supplies",
          "Develops members' cultural, political, and social awareness through projects",
        ],
      },
    ],
  },
  {
    title: "Who can access the Activities Hub?",
    content: "The Activities Hub is primarily used by the UP CURSOR Activities Committee. However, any UP CURSOR-affiliated student or alumni may access it upon request.",
  },
  {
    title: "What is the purpose of the Activities Hub?",
    content: "It centralizes the SOPs and guidelines related to the work and responsibilities of the Activities Committee, making acti-related information more accessible.",
  },
  {
    title: "Are the SOPs mandatory to follow?",
    content: "Yes. Following the SOPs keeps our processes consistent and organized.",
  },
  {
    title: "How far in advance should I book a venue?",
    content: "Most buildings have their own lead time regulations for venue bookings. But to avoid conflicts, it is advisable to reserve a venue 2–3 weeks in advance.",
  },
  {
    title: "Who should I contact if I have a question not listed here?",
    content: "You may contact the current term's Activities Head, Jana Rodriguez.",
  },
];
