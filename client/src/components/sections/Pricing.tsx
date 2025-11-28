import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            Less than one translator call
          </h2>
          <p className="text-gray-600">Transparent pricing. No hidden fees. Cancel anytime.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-2xl">Free</CardTitle>
              <CardDescription>For the occasional letter.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-gray-900">€0</span>
                <span className="text-gray-500">/month</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-600">
                  <Check className="w-5 h-5 text-gray-400" /> 3 documents per month
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <Check className="w-5 h-5 text-gray-400" /> Basic explanations
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <Check className="w-5 h-5 text-gray-400" /> Community access
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full h-12 text-lg">Start Free</Button>
            </CardFooter>
          </Card>

          {/* Pro Plan */}
          <Card className="border-2 border-secondary shadow-xl bg-white relative overflow-hidden transform md:-translate-y-4">
            <div className="absolute top-0 right-0 bg-secondary text-white px-3 py-1 text-xs font-bold uppercase rounded-bl-lg">
              Recommended
            </div>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                Pro <Badge className="bg-blue-100 text-primary hover:bg-blue-100">Best Value</Badge>
              </CardTitle>
              <CardDescription>Total peace of mind.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold text-gray-900">€10</span>
                <span className="text-gray-500">/month</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-900 font-medium">
                  <div className="rounded-full bg-green-100 p-1"><Check className="w-3 h-3 text-green-600" /></div>
                  Unlimited documents
                </li>
                <li className="flex items-center gap-2 text-gray-900 font-medium">
                  <div className="rounded-full bg-green-100 p-1"><Check className="w-3 h-3 text-green-600" /></div>
                  Full AI analysis
                </li>
                <li className="flex items-center gap-2 text-gray-900 font-medium">
                  <div className="rounded-full bg-green-100 p-1"><Check className="w-3 h-3 text-green-600" /></div>
                  Deadline tracking & reminders
                </li>
                <li className="flex items-center gap-2 text-gray-900 font-medium">
                  <div className="rounded-full bg-green-100 p-1"><Check className="w-3 h-3 text-green-600" /></div>
                  Priority support
                </li>
                <li className="flex items-center gap-2 text-gray-900 font-medium">
                  <div className="rounded-full bg-green-100 p-1"><Check className="w-3 h-3 text-green-600" /></div>
                  Unlimited document archive
                </li>
              </ul>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button className="w-full bg-secondary hover:bg-secondary/90 text-white h-12 text-lg font-bold shadow-lg shadow-orange-200">
                Try Free for 14 Days
              </Button>
              <p className="text-xs text-center text-gray-500">No credit card required for free trial</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
