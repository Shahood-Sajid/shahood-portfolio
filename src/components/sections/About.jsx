import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { personalInfo } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16">
      <div className="container-custom">
        <SectionHeading title="About Me" className="mb-8 md:mb-10" />

        <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="relative w-44 max-w-full justify-self-center md:w-full md:justify-self-start">
            <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-r from-primary-500 to-primary-700 opacity-20 blur-xl" />
            <div className="relative glass-card overflow-hidden p-1.5">
              <img src={personalInfo.profileImage} alt={personalInfo.name}
                className="aspect-square w-full rounded-xl object-cover" loading="lazy" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="space-y-4 text-left text-neutral-600 dark:text-neutral-300 md:pt-2">
            {personalInfo.bio.split('\n\n').map((paragraph, index) => (
              <p key={index} className="leading-relaxed md:text-lg md:leading-8">
                {paragraph.trim()}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
