import React, { useState } from 'react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-100">
            <button
                className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-medium text-gray-900">{question}</span>
                <span className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-gray-500 leading-relaxed">{answer}</p>
            </div>
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        {
            question: "What is Launchly?",
            answer: "It's a curated collection of the best product launch videos from successful startups. We help you find inspiration for your own launch."
        },
        {
            question: "Is it free to use?",
            answer: "Yes! Browsing the gallery is completely free. We also have a Creator plan for advanced features like detailed analysis and script templates."
        },
        {
            question: "How can I submit my video?",
            answer: "You can submit your video through our submission form. We review all submissions to ensure high quality and relevance."
        },
        {
            question: "Do you offer video production services?",
            answer: "Not directly, but we can recommend some great agencies and freelancers who specialize in SaaS product videos."
        },
        {
            question: "Can I cancel my subscription?",
            answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period."
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-16">
                    <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold mb-4">
                        FAQ
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Your questions, answered.</h2>
                    <p className="text-gray-500">
                        Everything you need to know about the platform.
                    </p>
                </div>

                <div className="space-y-2">
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
