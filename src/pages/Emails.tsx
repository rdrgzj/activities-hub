import signature from "../assets/signature.png";
import { emails } from "../data/Emails";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function formatPlaceholders(text: string, example = false) {
  return text.split(/(\{[^{}]+\})/g).map((part, index) => {
    if (index % 2 === 0) return part;
    return example
      ? <code key={index}>{part}</code>
      : <span key={index} className="text-brand-red">{part}</span>;
  });
}

function EmailField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[14px] leading-5 text-brand-secondary mb-2">{label}</p>
      <div className="text-[16px] leading-6 text-brand-black border border-brand-secondary rounded-xl p-3 whitespace-pre-line">
        {formatPlaceholders(value)}
      </div>
    </div>
  );
}

const headingClass = "text-[24px] leading-[1.25] font-bold font-heading text-brand-black mt-10 mb-2";

export default function Emails() {
  const { hash } = useLocation();

  useEffect(() => {
    const targetId = hash.slice(1);
    if (!targetId) return;

    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [hash]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-8 text-left mb-5 font-sans text-brand-black">
      <header>
        <h1 className="text-[36px] leading-[1.2] font-bold font-heading tracking-tight mb-3">
          {emails.title}
        </h1>
        <p className="text-[14px] leading-5 text-brand-secondary max-w-2xl">
          {emails.description}
        </p>
      </header>

      <section id="email-template" className="scroll-mt-32">
        <h2 className={headingClass}>{emails.templateTitle}</h2>
        <div className="space-y-6 bg-brand-card border-2 border-brand-black rounded-2xl p-6 text-left shadow-[4px_4px_0_#161616]">
          <EmailField label={emails.subjectLabel} value={emails.subject} />
          <EmailField label={emails.bodyLabel} value={emails.body.join("\n\n")} />
        </div>
      </section>

      <section id="email-reminders" className="scroll-mt-32">
        <h2 className={headingClass}>{emails.remindersTitle}</h2>
        <ul className="list-disc pl-5 space-y-2 text-[16px] leading-6 text-brand-black">
          <li>
            {emails.signatureReminder}
            <img
              src={signature}
              alt={emails.signatureAlt}
              className="mt-2 mb-6 w-100 h-auto border border-brand-secondary/25 rounded-xl object-contain"
            />
          </li>
          {emails.reminders.map((reminder) => (
            <li key={reminder}>{formatPlaceholders(reminder, true)}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
