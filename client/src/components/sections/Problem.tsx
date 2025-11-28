import { motion } from 'framer-motion';
import { AlertTriangle, HelpCircle, Clock, Banknote, HeartCrack } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const painPoints = [
  {
    icon: AlertTriangle,
    title: "Is this urgent?",
    description: "Fear of missing deadlines and getting fined.",
    color: "text-red-500",
    bg: "bg-red-50"
  },
  {
    icon: HelpCircle,
    title: "What does this mean?",
    description: "Google Translate gives words, not understanding.",
    color: "text-orange-500",
    bg: "bg-orange-50"
  },
  {
    icon: Clock,
    title: "3 hours later...",
    description: "Still unsure after a deep-dive on Reddit threads.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: Banknote,
    title: "€80 for one letter?",
    description: "Professional translators are too expensive for daily mail.",
    color: "text-green-500",
    bg: "bg-green-50"
  },
  {
    icon: HeartCrack,
    title: "Asking friends again...",
    description: "The guilt of constantly being a burden to locals.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  }
];

export default function Problem() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            You're smart. Educated. Capable. <br/>
            <span className="text-primary">So why does bureaucracy make you feel stupid?</span>
          </h2>
          <p className="text-lg text-gray-600">
            It's not your fault. Official language is designed to be confusing, even for locals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardHeader className="pb-2">
                  <div className={`w-12 h-12 ${point.bg} rounded-lg flex items-center justify-center mb-4`}>
                    <point.icon className={`w-6 h-6 ${point.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">{point.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{point.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center"
          >
            <div className="text-center p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">There's a better way</h3>
              <div className="w-1 h-12 bg-primary/20 mx-auto my-4 rounded-full" />
              <p className="text-primary font-medium">Scroll down ↓</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
