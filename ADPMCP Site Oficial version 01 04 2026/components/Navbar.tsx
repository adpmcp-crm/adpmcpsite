'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Facebook, Instagram, Youtube, Music2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Quem Somos', href: '/quem-somos' },
  { name: 'Nossa Missão', href: '/nossa-missao' },
  { name: 'Onde Estamos', href: '/onde-estamos' },
  { name: 'Ofertas', href: '/ofertas' },
  { name: 'Departamentos', href: '/departamentos' },
  { name: 'News', href: '/news' },
  { name: 'Loja', href: '/livraria' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/adpmcomunhaoeplenitude' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/adpmcomunhaoeplenitude/' },
  { name: 'Youtube', icon: Youtube, href: 'https://www.youtube.com/channel/UCLqIahcNeRF7nmZrwcolR-w/' },
  { name: 'Tiktok', icon: Music2, href: 'https://www.tiktok.com/@tvplenitue_mcp' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-12 h-12">
            <Image 
              src="https://i.postimg.cc/mtPQFRJb/ADPMCP_LOGOSITE_QUADRADO_FAVICON.png" 
              alt="ADPMCP Logo" 
              fill 
              className="object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className={cn("font-display font-bold text-lg leading-tight", scrolled ? "text-primary" : "text-white")}>
              ADPMCP
            </span>
            <span className={cn("text-[8px] md:text-[10px] uppercase tracking-widest font-medium opacity-80", scrolled ? "text-slate-600" : "text-white/80")}>
              Comunhão e Plenitude
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-secondary",
                  scrolled ? "text-slate-700" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="h-6 w-px bg-slate-300/30 mx-2" />

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "transition-transform hover:scale-110",
                  scrolled ? "text-slate-600 hover:text-primary" : "text-white/90 hover:text-white"
                )}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn("lg:hidden p-2", scrolled ? "text-primary" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-slate-800"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="h-px bg-slate-100 w-full" />
            <div className="flex items-center gap-6 justify-center">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-slate-600"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
