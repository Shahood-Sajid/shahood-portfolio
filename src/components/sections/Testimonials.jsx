import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  // Skip if no testimonials
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom">
        <SectionHeading title="Testimonials" subtitle="What clients say about my work" />

        <div className="flex flex-wrap justify-center gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card relative w-full max-w-md p-6 md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]">
              
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 text-primary-500/20" size={40} />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16}
                    className={i < testimonial.rating ? 'fill-amber-700 text-amber-700 dark:fill-yellow-400 dark:text-yellow-400' : 'text-neutral-400 dark:text-neutral-600'} />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-neutral-700 dark:text-neutral-300 mb-6 italic">"{testimonial.text}"</p>

              {/* Client Info */}
              <div className="flex items-center gap-3">
                {testimonial.image ? (
                  <img src={testimonial.image} alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <span className="text-primary-700 dark:text-primary-400 font-bold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <h4 className="text-neutral-900 dark:text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm">{testimonial.title}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
