import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    question: 'How secure are my documents?',
    answer: 'We use industry-standard 256-bit encryption and multi-factor authentication to ensure your documents are safe and secure at all times.',
  },
  {
    question: 'Is TrueMark legally binding?',
    answer: 'Yes, TrueMark signatures are fully compliant with ESIGN, UETA, and eIDAS regulations, making them legally binding in most countries worldwide.',
  },
  {
    question: 'Can I integrate TrueMark with my existing tools?',
    answer: 'Absolutely! We offer a robust API and pre-built integrations for popular tools like Salesforce, Google Drive, and Slack.',
  },
]

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 bg-truemark-bg-light">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-truemark-navy mb-4">Frequently Asked Questions</h2>
          <p className="text-truemark-navy/60">Everything you need to know about TrueMark.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-truemark-navy">{faq.question}</span>
                {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openIndex === index && (
                <div className="p-6 pt-0 text-truemark-navy/60 text-sm leading-relaxed border-t border-gray-50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
