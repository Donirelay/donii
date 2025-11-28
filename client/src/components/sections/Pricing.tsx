import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Download LexHelps now and start managing your documents, deadlines, and bureaucracy with AI-powered clarity.
          </p>
          
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <img 
              src="/logo.png" 
              alt="LexHelps Logo" 
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
            />
          </div>
          
          <a 
            href="https://apps.apple.com/co/app/lexhelps/id6747161585?l=en-GB" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-white h-14 px-8 text-lg font-bold shadow-lg shadow-orange-200 flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Now
            </Button>
          </a>
          <p className="text-sm text-gray-500 mt-4">
            Available on the App Store
          </p>
        </div>
      </div>
    </section>
  );
}
