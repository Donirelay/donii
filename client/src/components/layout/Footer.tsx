import { Link } from "wouter";
import { Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-xl font-bold font-heading text-gray-900">
                LexHelps
              </span>
            </div>
            <p className="text-gray-500 mb-6">
              From confusion to clarity. The essential AI assistant for expats living abroad.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Product</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><span className="text-gray-400">Download App (Coming Soon)</span></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Imprint</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 LexHelps. Built with ❤️ for expats everywhere.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-all duration-300 text-gray-600">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-all duration-300 text-gray-600">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-all duration-300 text-gray-600">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
