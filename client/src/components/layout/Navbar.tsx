import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <span className={cn("text-xl font-bold font-heading tracking-tight", isScrolled ? "text-primary" : "text-primary")}>
            LexHelps
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">How it Works</button>
          <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Features</button>
          <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Pricing</button>
          <Button 
            onClick={() => scrollToSection('pricing')} 
            variant={isScrolled ? "default" : "secondary"}
            className={cn("font-semibold", !isScrolled && "bg-secondary text-white hover:bg-secondary/90")}
          >
            Try Free
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <button onClick={() => scrollToSection('how-it-works')} className="text-left text-sm font-medium text-gray-600 p-2">How it Works</button>
          <button onClick={() => scrollToSection('features')} className="text-left text-sm font-medium text-gray-600 p-2">Features</button>
          <button onClick={() => scrollToSection('pricing')} className="text-left text-sm font-medium text-gray-600 p-2">Pricing</button>
          <Button onClick={() => scrollToSection('pricing')} className="w-full bg-secondary hover:bg-secondary/90 text-white">Try Free</Button>
        </div>
      )}
    </nav>
  );
}
