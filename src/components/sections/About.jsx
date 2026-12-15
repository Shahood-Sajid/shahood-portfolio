import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { personalInfo } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading title="About Me" subtitle="Get to know me better" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl opacity-20 blur-xl" />
              {/* Image */}
              <div className="relative glass-card p-2 overflow-hidden">
                <img src={personalInfo.profileImage} alt={personalInfo.name}
                  className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
              </div>
            </div>
          </motion.div>

          {/* Bio Content */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            {/* Bio */}
            <div className="prose prose-invert prose-lg">
              {personalInfo.bio.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
                  {paragraph.trim()}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
