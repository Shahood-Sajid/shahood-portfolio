import { Briefcase, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/content';

const connectLinkClass = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="container-custom py-12">
        <div className="mb-8 flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">
              {personalInfo.name.split(' ')[0]}<span className="text-neutral-400 dark:text-neutral-400">.</span>
            </h3>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              {personalInfo.title} based in {personalInfo.location}.<br />
              {personalInfo.availability}
            </p>
          </div>

          <div>
            <h4 className="text-neutral-900 dark:text-white font-semibold mb-4">Connect</h4>
            <div className="flex flex-wrap items-center gap-1 md:gap-x-0 lg:gap-x-2">
              {socialLinks.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer"
                  aria-label="GitHub" className={connectLinkClass}>
                  <Github size={20} />
                </a>
              )}
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  aria-label="LinkedIn" className={connectLinkClass}>
                  <Linkedin size={20} />
                </a>
              )}
              {socialLinks.upwork && (
                <a href={socialLinks.upwork} target="_blank" rel="noopener noreferrer"
                  className={`${connectLinkClass} text-sm font-medium`}>
                  <Briefcase size={20} aria-hidden="true" /> Upwork
                </a>
              )}
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`} aria-label="Send email" title="Send email"
                  className={connectLinkClass}>
                  <Mail size={20} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-black/10 dark:border-white/10 flex justify-center items-center">
          <p className="text-neutral-400 dark:text-neutral-500 text-sm">© {currentYear} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
