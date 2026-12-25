import { emails } from "./Emails";
import { venueList } from "./Venues";
import { questions } from "./FAQs";
import { sopsList, reminders } from "./SOPs";

function entry(category: string, title: string, path: string, alias = "") {
  return { category, title, path, alias };
}

export const searchIndex = [
  ...venueList.map(({ id, title }) =>
    entry("Venues", title, "/venues?venue=" + id, id)
  ),
  ...sopsList.map(({ title }, index) =>
    entry("SOPs", title, `/sops?item=${index}#item-${index}`)
  ),
  entry("SOPs", reminders.title, "/sops#reminders"),
  ...questions.map(({ title }, index) =>
    entry("FAQs", title, `/faqs?item=${index}#item-${index}`)
  ),
  entry("Emails", emails.title, "/emails"),
  entry("Resources", "Resources & Forms", "/resources"),
  entry("Home", "Activities Hub", "/"),
];
