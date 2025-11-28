import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import mariaImg from '@assets/generated_images/portrait_of_a_young_spanish_woman.png';
import rajImg from '@assets/generated_images/portrait_of_a_young_indian_man.png';
import sarahImg from '@assets/generated_images/portrait_of_a_young_american_woman.png';

const testimonials = [
  {
    name: "Maria",
    age: 28,
    from: "Spain",
    to: "Berlin",
    image: mariaImg,
    quote: "Before LexHelps, I spent €200/month on translators. Now €10/month and I'm actually independent. Best money I spend.",
    stars: 5
  },
  {
    name: "Raj",
    age: 32,
    from: "India",
    to: "Munich",
    image: rajImg,
    quote: "Got a Finanzamt letter at 9pm Sunday. Panicked. Scanned it in LexHelps. 'No action needed.' Relief is priceless.",
    stars: 5
  },
  {
    name: "Sarah",
    age: 30,
    from: "USA",
    to: "Frankfurt",
    image: sarahImg,
    quote: "I don't dread my mailbox anymore. Every letter gets scanned immediately. I finally feel capable living here.",
    stars: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-blue-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
            Join 1,000+ expats who stopped stressing
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-700 text-lg mb-6 flex-grow italic">"{testimonial.quote}"</p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}, {testimonial.age}</p>
                  <p className="text-sm text-gray-500">{testimonial.from} → {testimonial.to}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="text-primary font-semibold hover:underline decoration-2 underline-offset-4">
            Join them
          </button>
        </div>
      </div>
    </section>
  );
}
