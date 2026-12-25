import { GuideAccordion } from "../components/GuideAccordion";
import { intro, questions } from "../data/FAQs";

export default function FAQs() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8 text-left mb-5">
      <GuideAccordion intro={intro} items={questions} />
    </div>
  );
}
