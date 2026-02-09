"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export default function TestimonialsSection() {
  const testimonials: Testimonial[] = [
    {
      quote: "CloudBD transformed how we manage our production databases. The real-time monitoring saved us during a critical incident.",
      author: "Sarah Chen",
      role: "Senior DevOps Engineer",
      company: "TechFlow"
    },
    {
      quote: "The analytics dashboard gives us insights we never had before. It's like having a DBA team without the overhead.",
      author: "Mike Rodriguez",
      role: "CTO",
      company: "DataSync"
    },
    {
      quote: "Security monitoring and SSL verification out of the box. We passed our SOC 2 audit with flying colors thanks to CloudBD.",
      author: "Emily Zhang",
      role: "Head of Security",
      company: "SecureApp"
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Loved by Developers</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            See what teams are saying about CloudBD
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                  {testimonial.author[0]}
                </div>
                <div>
                  <div className="font-bold text-sm">{testimonial.author}</div>
                  <div className="text-xs text-slate-500">{testimonial.role} at {testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
