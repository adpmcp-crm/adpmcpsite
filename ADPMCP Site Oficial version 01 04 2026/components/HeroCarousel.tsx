'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const slides = [
  {
    id: 1,
    title: '',
    subtitle: 'Conheça nossa direção para este ano profético.',
    image: 'https://i.postimg.cc/0Nq41Bw6/banner-hero.jpg',
    cta: 'Baixar Slide',
    href: '#',
    isDownload: true
  },
  {
    id: 2,
    title: 'Nossos Pilares',
    subtitle: '1º Oração e Jejum; 2º Palavra; 3º Comunhão; 4º Louvor e Adoração',
    image: 'https://i.postimg.cc/bN3KXh0B/banner-hero-2.jpg',
    cta: 'Ver Pilares',
    href: '/pilares'
  },
  {
    id: 3,
    title: '',
    subtitle: 'Conheça os fundadores da ADP Ministério Comunhão e Plenitude.',
    image: 'https://i.postimg.cc/nVQzc3S0/ADP-MCP-Ano-da-Purificacao-(2).jpg',
    cta: 'Conhecer História',
    href: '/fundadores'
  },
  {
    id: 4,
    title: 'Cruzada Cristo Vive',
    subtitle: 'Realizada sempre com fim único de salvação de almas.',
    image: 'https://i.postimg.cc/mD4sLSPS/cruzada-cristo-vive.jpg',
    cta: 'Saiba Mais',
    href: '/cristovive'
  },
  {
    id: 5,
    title: 'Projectos Sociais',
    subtitle: 'Amor em ação através de nossas frentes sociais.',
    image: 'https://i.postimg.cc/j52h3tqH/cesta-basica-2.jpg',
    cta: 'Ver Projectos',
    href: '/projetos'
  },
  {
    id: 6,
    title: 'Livraria ADPMCP',
    subtitle: 'Edificação através da leitura. Livros disponíveis na Amazon.',
    image: 'https://picsum.photos/seed/church6/1920/1080',
    cta: 'Ir para Loja',
    href: '/livraria'
  }
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="relative h-full w-full"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            fill
            className="object-cover opacity-60"
            priority
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />

          <div className="absolute inset-0 flex items-end justify-start text-left px-6 md:px-12 pb-20 md:pb-32">
            <div className="max-w-4xl space-y-6">
              <motion.h1
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tighter"
              >
                {slides[current].title}
              </motion.h1>
              <motion.p
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg md:text-2xl text-white/90 font-medium max-w-2xl"
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <Link
                  href={slides[current].href}
                  className="inline-block bg-secondary hover:bg-amber-500 text-white font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg uppercase tracking-wider text-sm"
                >
                  {slides[current].cta}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-sm"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-sm"
      >
        <ChevronRight size={32} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-1.5 transition-all rounded-full",
              current === i ? "w-10 bg-secondary" : "w-4 bg-white/30"
            )}
          />
        ))}
      </div>
    </section>
  );
}
