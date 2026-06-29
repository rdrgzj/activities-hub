import { useState } from "react";

interface Question {
    question: string;
    answer: React.ReactNode;
}

export default function FAQs() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    const questions: Question[] = [
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
        {
            question: 'Question',
            answer: 'Answer'
        },
    ];

    return (

        <div className="max-w-3xl mx-auto px-6 py-8 text-left mb-5">
            <h1 className="text-2xl md:text-5xl font-heading font-brand-black tracking-tight mb-3">
            Frequently Asked Questions
            </h1>
            <p className="text-sm md:text-xl text-brand-black-50 max-w-2xl">
            Quick answers to common logistics questions. Can't find what you need? Contact the Activities Head directly.
            </p>

            <div className="flex flex-col gap-5 py-10 mx-auto w-full">
            {questions.map((question, index) => {
                const isOpen = openIndex === index;

                return (
                    <div 
                    key={index}
                    className="bg-white border-2 border-black rounded-[1.25rem] transition-all duration-100 overflow-hidden text-left shadow-[0_4px_0_0_rgba(0,0,0,1)]"
                    >
                    <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-center justify-between p-4 md:p-6 cursor-pointer font-heading hover:bg-gray-50/50"
                    >
                        <span className="text-left text-sm md:text-xl">{question.question}</span>
                        <span className={`text-base md:text-xl transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
                        &gt;
                        </span>
                    </button>

                    <div 
                        className={`transition-all duration-300 ease-in-out px-6 border-black overflow-hidden
                        ${isOpen ? 'max-h-[1000px] pb-6 opacity-100 border-t-2 pt-4' : 'max-h-0 opacity-0 border-t-0'}`}
                    >
                        {question.answer}
                    </div>
                    </div>
                );
            })}

        </div>
        </div>
    )
}