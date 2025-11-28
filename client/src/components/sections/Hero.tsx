import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check, ScanLine } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import heroImage from '@assets/generated_images/modern_smartphone_displaying_a_scanning_interface.png';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const scrollToDemo = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Lead captured:', { email, timestamp: new Date().toISOString() });
    toast({
      title: "Success!",
      description: "You've been added to the early access list.",
    });
    setIsDialogOpen(false);
    setEmail('');
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-white">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-orange-100/30 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 border border-blue-200 text-primary text-sm font-medium">
              <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
              From confusion to clarity in 10 seconds
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-gray-900 leading-[1.1] tracking-tight">
              Stop spending hours trying to understand <span className="text-primary">official letters</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
              Scan any document. Get instant clarity in your language. Know exactly what to do next.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg h-14 px-8 rounded-full shadow-lg shadow-orange-500/20 transition-all hover:scale-105">
                    Try Free - No Credit Card
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Get Early Access</DialogTitle>
                    <DialogDescription>
                      Join the waitlist to be the first to try LexHelps. We'll notify you when we launch.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-white">
                      Join Waitlist
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>

              <Button 
                variant="ghost" 
                size="lg" 
                className="text-gray-600 hover:text-primary hover:bg-blue-50 text-lg h-14 px-8 rounded-full gap-2 group"
                onClick={scrollToDemo}
              >
                See How It Works <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p>Trusted by 1,000+ expats</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto max-w-[320px] md:max-w-[400px]"
          >
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden border-[8px] border-gray-900 shadow-2xl bg-black">
                 <img 
                  src={heroImage} 
                  alt="App Interface" 
                  className="w-full h-auto object-cover block"
                />
                
                {/* Overlay Animation for Scan */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-2 bg-blue-500/80 shadow-[0_0_20px_rgba(59,130,246,0.6)] z-30"
                  animate={{ top: ['10%', '90%', '10%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Success Pop-up */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                  className="absolute bottom-8 left-4 right-4 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg z-40 border border-gray-100"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Payment Required</p>
                      <p className="text-xs text-gray-600 mt-1">Pay €45.00 by Oct 14 to avoid fees.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            {/* Decorative circles behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gray-200 rounded-full z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-gray-100 rounded-full z-0" />
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
