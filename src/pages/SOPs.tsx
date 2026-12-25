import { GuideAccordion } from "../components/GuideAccordion";
import { intro, sopsList, reminders } from "../data/SOPs";

export default function SOPs() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8 text-left mb-5">
      <GuideAccordion intro={intro} items={sopsList} />
      <section id="reminders" className="max-w-3xl bg-brand-red/1 border-2 border-brand-red rounded-[1.25rem] p-7">
        <h2 className="text-2xl font-black font-heading tracking-tight text-brand-red mb-4 uppercase">
          {reminders.title}
        </h2>
        <div className="space-y-6 font-sans">
          {reminders.groups.map(({ title, items }) => (
            <div key={title}>
              <h3 className="font-bold text-brand-black mb-1">{title}</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm text-brand-black leading-relaxed">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
          <p className="bg-brand-white border-l-4 border-brand-red p-3 text-sm font-bold text-brand-black leading-relaxed italic">
            {reminders.note}
          </p>
        </div>
      </section>
    </div>
  );
}
