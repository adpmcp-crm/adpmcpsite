'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, BookOpen, ExternalLink, Headphones, Presentation, Play } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const books = [
  {
    title: 'Manual de Instrução para um casamento Feliz',
    author: 'Rev. Ananias Alberto',
    image: 'https://i.postimg.cc/5NBdqW5T/manual-2.jpg',
    platform: 'Amazon',
    link: 'https://www.amazon.com.br/Manual-Instru%C3%A7%C3%A3o-para-Casamento-Feliz-ebook/dp/B0FSCKZFHY'
  },
  {
    title: 'Filhos de Honra',
    author: 'Rev. Ananias Alberto',
    image: 'https://i.postimg.cc/k550m6rP/filhos-de-honra-2.jpg',
    platform: 'Amazon',
    link: 'https://www.amazon.com.br/Filhos-Honra-Paternidade-Espiritual-Obedi%C3%AAncia-ebook/dp/B0FS75ZV5C'
  },
  {
    title: 'Deus Ainda Fala Connosco',
    author: 'Job Zezz',
    image: 'https://i.postimg.cc/yx8rdPwH/DEUS-AINDA-FALA-CONNOSCO-capa-oficial.jpg',
    platform: 'Amazon',
    link: 'https://www.amazon.com.br/Deus-Ainda-Fala-Connosco-LUGARES-ebook/dp/B0GT1W25TQ'
  },
  {
    title: 'O que nunca me contaram sobre a Embala',
    author: 'Rev. Ananias Alberto',
    image: 'https://i.postimg.cc/vTKXmdr1/Job-Zezz-O-que-nunca-capa-livro.jpg',
    platform: 'Amazon',
    link: 'https://www.amazon.com.br/Nunca-contaram-sobre-Embala-Altar-ebook/dp/B0GT4W78GM'
  },
  {
    title: 'Encontradamente Kids e os 7 Pilares da Sociedade',
    author: 'Job Zezz',
    image: 'https://i.postimg.cc/Jzs3hg0s/81rrpk-Aw-Pk-L-SL1500.jpg',
    platform: 'Brevemente',
    link: '#',
    isComingSoon: true
  },
  {
    title: 'Ministério da Mídia',
    author: 'Job Zezz',
    image: 'https://i.postimg.cc/6q8Lg1k8/Ministerio-da-Midia-CAPA-OFICIAL.jpg',
    platform: 'Brevemente',
    link: '#',
    isComingSoon: true
  },
  {
    title: 'O Poder Atómico com Deus através do Jejum e da oração',
    author: 'Rev. Franklin Hall',
    image: 'https://i.postimg.cc/BbCpxKfm/61wkwp9m-WGL-AC-UF1000-1000-QL80.jpg',
    platform: 'Amazon',
    link: 'https://www.amazon.com.br/Poder-At%C3%B3mico-com-Deus-Atrav%C3%A9s-ebook/dp/B0CSN9LRWH'
  }
];

const audiobooks = [
  {
    title: 'Filhos de Honra',
    youtubeId: 'fZ4f6VH3u9Y'
  },
  {
    title: 'O poder atómico com Deus através do Jejum e da Oração',
    youtubeId: 'ASeWp-vWwQM'
  }
];

const categories = [
  { id: 'livro', name: 'Livro', icon: BookOpen },
  { id: 'audiobook', name: 'Audiobook', icon: Headphones },
  { id: 'slide', name: 'Slide de Pregação', icon: Presentation },
];

export default function Livraria() {
  const [activeTab, setActiveTab] = useState('livro');

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Livraria ADPMCP</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Edificação e conhecimento através da literatura cristã e materiais de estudo.</p>
        </div>
      </section>

      <section className="section-padding space-y-16">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={cn(
                "flex items-center gap-3 px-8 py-4 rounded-full font-bold transition-all shadow-sm",
                activeTab === cat.id 
                  ? "bg-primary text-white scale-105" 
                  : "bg-white text-slate-500 hover:bg-slate-50 border border-slate-100"
              )}
            >
              <cat.icon size={20} />
              {cat.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'livro' && (
            <motion.div
              key="livros"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            >
              {books.map((book, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col"
                >
                  <div className="relative h-[450px] bg-slate-100">
                    <Image src={book.image} alt={book.title} fill className="object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-primary shadow-sm">
                      {book.isComingSoon ? 'Brevemente' : 'Amazon'}
                    </div>
                  </div>
                  <div className="p-8 space-y-6 flex-1 flex flex-col">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-slate-800 leading-tight">{book.title}</h3>
                      <p className="text-slate-500 font-medium">{book.author}</p>
                    </div>
                    
                    <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{book.platform}</span>
                      {!book.isComingSoon ? (
                        <a 
                          href={book.link} 
                          target="_blank"
                          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-blue-900 transition-all"
                        >
                          <ShoppingBag size={18} /> Comprar
                        </a>
                      ) : (
                        <span className="text-slate-400 font-bold italic">Em breve</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'audiobook' && (
            <motion.div
              key="audiobooks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold text-slate-900">Audiobook Completo</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">Ouça as mensagens edificantes em formato de áudio através do nosso canal oficial.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {audiobooks.map((audio, i) => (
                  <div key={i} className="space-y-6">
                    <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-200">
                      <iframe 
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${audio.youtubeId}`}
                        title={audio.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                        <Play size={24} fill="currentColor" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800">{audio.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'slide' && (
            <motion.div
              key="slides"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 space-y-8 text-center">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-primary mx-auto">
                  <Presentation size={40} />
                </div>
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-slate-900">Slide das Pregações - Grátis</h2>
                  <p className="text-slate-500 text-lg">Acesse nossa biblioteca de slides e materiais de estudo para aprofundar seu conhecimento bíblico.</p>
                </div>
                <a 
                  href="#" 
                  className="inline-flex items-center gap-3 bg-primary text-white px-12 py-5 rounded-full font-black text-xl hover:bg-blue-900 transition-all shadow-xl"
                >
                  Acessar Biblioteca <ExternalLink size={24} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
