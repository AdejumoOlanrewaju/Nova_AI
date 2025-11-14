import React, { useState } from 'react'
import { BiChevronDown } from 'react-icons/bi';

const Faq = () => {
    const faqs = [
        {
            question: 'What is your refund policy?',
            answer:
                'We offer a 14-day money-back guarantee. If you are not satisfied with our service, contact support within 14 days for a full refund.',
        },
        {
            question: 'How long does it take to set up?',
            answer:
                'Setup takes just a few minutes. Once you sign up, you can access your dashboard immediately.',
        },
        {
            question: 'Is there a free trial available?',
            answer:
                'Yes, we offer a 7-day free trial with access to all premium features — no credit card required.',
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className='faq-section'>
            <div className="max-w-7xl mx-auto">
                <h2 className='section-title text-center'>
                    <span className='block'>Frequently Asked</span>
                    <span className='block'>Questions</span>

                </h2>
                <p className='mt-5 text-gray-300 text-center mx-auto lg:max-w-4xl'>
                    <span className="block text-gray-400">Have questions about Nova AI? Here are some of the most common inquiries we </span>
                    <span className="block text-gray-400">receive from our users. If you have further questions, feel free to contact us.</span>
                </p>

                <div className="space-y-4 mt-10 faqs-container">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl transition-all duration-300 hover:border-white/20 faq-item"
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex justify-between items-center px-6 py-4 text-left text-white"
                            >
                                <span className="font-medium">{faq.question}</span>
                                <BiChevronDown
                                    className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                                        }`}
                                />
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <p className="py-6 px-4 text-sm text-white/70">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Faq
