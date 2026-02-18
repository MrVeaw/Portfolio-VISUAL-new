import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Heart } from 'lucide-react';

const footerLinks = {
  navigation: [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ],
  social: [
    { name: 'Fiverr', icon: ExternalLink, href: 'https://www.fiverr.com/s/P292jAp' },
  ],
};

export function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative w-full border-t border-white/5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
      
      <div className="relative w-full px-6 md:px-12 lg:px-24 py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <motion.a
                href="#"
                className="inline-block text-4xl font-extrabold gradient-text mb-4"
                whileHover={{ scale: 1.02 }}
                data-cursor-hover="link"
              >
                Visual
              </motion.a>
              <p className="text-slate-400 max-w-md mb-6">
                Hi, I&apos;m Rayan — a freelance web developer from France. 
                I build modern, futuristic websites with React, JavaScript, 
                Tailwind CSS & more. Available on Fiverr.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {footerLinks.social.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      data-cursor-hover="button"
                      aria-label={social.name}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Navigation
              </h4>
              <ul className="space-y-3">
                {footerLinks.navigation.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                      whileHover={{ x: 4 }}
                      data-cursor-hover="link"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Get in Touch
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://www.fiverr.com/s/P292jAp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
                    data-cursor-hover="link"
                  >
                    Hire me on Fiverr
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <span className="text-slate-400">
                    France
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                &copy; {new Date().getFullYear()} Visual Studio — Rayan. All rights reserved.
              </p>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                Crafted with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> using React & Tailwind
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
