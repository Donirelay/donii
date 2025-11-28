import { motion } from 'framer-motion';
import { ArrowRight, Mail, Clock, AlertCircle, Euro, Moon, Zap, CheckCircle, Smile } from 'lucide-react';

export default function Transformation() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">
            Here's what changes with LexHelps
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-0 max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          {/* Before */}
          <div className="bg-gray-50 p-8 md:p-12 border-r border-gray-100 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gray-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <h3 className="text-xl font-bold text-gray-500 mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gray-400" />
              WITHOUT LEXHELPS
            </h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-gray-500">
                <Mail className="w-6 h-6 shrink-0" />
                <span>Letter arrives → <strong className="text-gray-700">Panic</strong></span>
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <Clock className="w-6 h-6 shrink-0" />
                <span>3 hours of Google + Reddit</span>
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <AlertCircle className="w-6 h-6 shrink-0" />
                <span>Still uncertain what to do</span>
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <Euro className="w-6 h-6 shrink-0" />
                <span>€80 for a translator</span>
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <Moon className="w-6 h-6 shrink-0" />
                <span>Lose sleep worrying</span>
              </li>
            </ul>
          </div>

          {/* After */}
          <div className="bg-white p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-50/50 pointer-events-none" />
            <h3 className="text-xl font-bold text-primary mb-8 flex items-center gap-2 relative z-10">
              <span className="w-2 h-2 rounded-full bg-primary" />
              WITH LEXHELPS
            </h3>
            <ul className="space-y-6 relative z-10">
              <li className="flex items-center gap-4 text-gray-900">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-medium">Letter arrives → <strong className="text-primary">Scan in app</strong></span>
              </li>
              <li className="flex items-center gap-4 text-gray-900">
                <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="font-medium">10 seconds to clarity</span>
              </li>
              <li className="flex items-center gap-4 text-gray-900">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span className="font-medium">Know exactly what to do</span>
              </li>
              <li className="flex items-center gap-4 text-gray-900">
                <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                  <Euro className="w-4 h-4" />
                </div>
                <span className="font-medium">€10/month unlimited</span>
              </li>
              <li className="flex items-center gap-4 text-gray-900">
                <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 shrink-0">
                  <Smile className="w-4 h-4" />
                </div>
                <span className="font-medium">Peace of mind</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
