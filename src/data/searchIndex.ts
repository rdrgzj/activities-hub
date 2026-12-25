import { sopsList, reminders } from "./SOPs";
import { venueList } from "./Venues";
import { emails } from "./Emails";
import { resources } from "./Resources";
import { questions } from "./FAQs";


function entry(category: string, title: string, path: string, alias = "") {
  return { category, title, path, alias };
}

const resourceSearchEntries = resources.groups.flatMap(({ links }) =>
  links.map(({ id, title }) =>
    entry("Resources", title, `/resources#resource-${id}`)
  )
);

export const searchIndex = [
  ...venueList.map(({ id, title }) =>
    entry("Venues", title, `/venues?venue=${id}`, id)
  ),

  ...sopsList.map(({ title }, index) =>
    entry("SOPs", title, `/sops?item=${index}#item-${index}`)
  ),

  entry("SOPs", reminders.title, "/sops#reminders"),

  ...questions.map(({ title }, index) =>
    entry("FAQs", title, `/faqs?item=${index}#item-${index}`)
  ),

  entry("Emails", emails.templateTitle, "/emails#email-template", "Email"),
  entry("Emails", emails.remindersTitle, "/emails#email-reminders"),

  ...resourceSearchEntries,
];
