import { motion } from 'framer-motion';
import { Camera, BrainCircuit, CheckSquare } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      icon: Camera,
      title: "SCAN",
      subtitle: "Take photo of any official document",
      description: "Works in any language: German, French, Dutch, Spanish...",
      color: "bg-blue-500"
    },
    {
      id: 2,
      icon: BrainCircuit,
      title: "UNDERSTAND",
      subtitle: "AI explains in 10 seconds",
      description: "It tells you what it is, what you need to do, deadlines, and consequences.",
      color: "bg-orange-500"
    },
    {
      id: 3,
      icon: CheckSquare,
      title: "COMPLETE",
      subtitle: "Get clear action steps",
      description: "Auto-archive documents, track deadlines, and never miss important dates.",
      color: "bg-green-500"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">From letter to action in 3 steps</h2>
          <p className="text-gray-400 text-lg">So simple, you'll actually look forward to checking the mail.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-800 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 text-center group"
            >
              <div className={`w-24 h-24 mx-auto ${step.color} rounded-2xl shadow-xl shadow-${step.color}/20 flex items-center justify-center mb-8 transform transition-transform group-hover:scale-110 duration-300`}>
                <step.icon className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2 tracking-wide">{step.title}</h3>
              <p className="text-lg font-medium text-white mb-3">{step.subtitle}</p>
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="inline-flex items-center text-secondary font-semibold hover:text-secondary/80 transition-colors text-lg">
            Try it now - it's free <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
