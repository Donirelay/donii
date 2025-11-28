import { motion } from 'framer-motion';

const stats = [
  { label: "Documents Analyzed", value: "1,247", suffix: "" },
  { label: "Hours Saved / User / Year", value: "150", suffix: "+" },
  { label: "Average Savings / Year", value: "€4,200", suffix: "" },
  { label: "Less Anxiety", value: "92", suffix: "%" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 font-heading">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-blue-100 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
