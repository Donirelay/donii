import { FileText, FolderOpen, CalendarClock, MessageSquareText, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const features = [
  {
    icon: FileText,
    title: "Document IQ",
    tagline: "Instant document analysis",
    description: "Upload any official letter, contract, or form. AI reads and explains it in your language.",
    className: "md:col-span-2"
  },
  {
    icon: FolderOpen,
    title: "Smart Archive",
    tagline: "Never lose a document again",
    description: "Automatically organized by type. Searchable. Always accessible.",
    className: ""
  },
  {
    icon: CalendarClock,
    title: "Deadline Guardian",
    tagline: "Never miss important dates",
    description: "Auto-extract deadlines from documents. Get reminders. Sync to calendar.",
    className: ""
  },
  {
    icon: MessageSquareText,
    title: "Context-Aware AI",
    tagline: "Ask anything about YOUR situation",
    description: "AI knows your uploaded documents. Get personalized answers, not generic advice.",
    className: "md:col-span-2"
  },
  {
    icon: Users,
    title: "Community Wisdom",
    tagline: "Learn from others' experiences",
    description: "See how people handled similar situations. Verified stories. Real solutions.",
    className: ""
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            Everything you need to handle life admin abroad
          </h2>
          <p className="text-lg text-gray-600">
            More than just translation. It's a complete system for managing your expat life.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className={`border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group ${feature.className}`}>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <p className="text-sm font-medium text-primary">{feature.tagline}</p>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-primary font-semibold hover:underline decoration-2 underline-offset-4">
            See it in action
          </button>
        </div>
      </div>
    </section>
  );
}
