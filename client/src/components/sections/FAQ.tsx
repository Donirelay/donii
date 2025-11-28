import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How accurate is the AI?",
    answer: "Our AI is trained on 10,000+ official documents and has 95%+ accuracy. It's specifically fine-tuned for bureaucratic language. However, for complex legal situations with serious consequences, we always recommend consulting a professional."
  },
  {
    question: "What languages do you support?",
    answer: "Documents can be in any language. We currently support explanations in English, Spanish, French, Arabic, Hindi, Chinese, Portuguese, Turkish, and over 40 other languages."
  },
  {
    question: "Is my data secure?",
    answer: "Yes. We use end-to-end encryption for all file transfers. Your documents are stored securely and are never shared with third parties. We are fully GDPR compliant and you can delete your data at any time."
  },
  {
    question: "Does this replace a lawyer?",
    answer: "For routine documents (tax letters, insurance notices, registration forms, utility bills), yes, it replaces the need for professional help. For active legal disputes, court summons, or complex immigration cases, we recommend professional legal counsel."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes. There are no long-term contracts. You can cancel anytime from your account settings with one click."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            Questions?
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-gray-100 rounded-lg px-4 data-[state=open]:bg-gray-50 transition-colors">
              <AccordionTrigger className="text-left text-lg font-medium py-4 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-20 text-center bg-gray-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold font-heading mb-4">Stop wasting hours. Start living.</h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">Join 1,000+ expats who got their life back. No credit card required to start.</p>
            <Button className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 rounded-full text-lg font-bold shadow-lg">
              Try Free - No Credit Card
            </Button>
            
            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-400">
              <span className="flex items-center gap-2"><span className="text-green-400">🔒</span> Secure & Private</span>
              <span className="flex items-center gap-2"><span className="text-blue-400">🌍</span> 15+ Languages</span>
              <span className="flex items-center gap-2"><span className="text-orange-400">⚡</span> 10-Second Clarity</span>
            </div>
            <p className="text-xs text-gray-500 mt-4">❤️ Made by an expat, for expats</p>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
