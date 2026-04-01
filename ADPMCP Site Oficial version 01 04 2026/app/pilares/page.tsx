'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const pillars = [
  {
    number: '1º',
    title: 'Oração e Jejum',
    description: 'A oração e o jejum constituem a base inegociável da nossa autoridade espiritual. Como igreja, entendemos que a batalha não é contra carne ou sangue, mas contra principados e potestades. Através da consagração, acessamos o trono da graça e movemos a mão de Deus em favor do Seu povo. Não há vitória sem joelhos no chão e renúncia da carne.'
  },
  {
    number: '2º',
    title: 'Palavra',
    description: 'A exposição fiel das Escrituras Sagradas é o alicerce que sustenta este ministério. Rejeitamos qualquer ensinamento que se desvie da sã doutrina. A Palavra é viva, eficaz e apta para discernir os pensamentos e intenções do coração. Ela é a lâmpada para os nossos pés e a luz para o nosso caminho, guiando-nos em toda a verdade.'
  },
  {
    number: '3º',
    title: 'Comunhão',
    description: 'A comunhão cristã é a expressão visível do Reino de Deus entre os homens. Seguindo o exemplo da igreja primitiva, perseveramos na doutrina dos apóstolos e na fração do pão. Somos um só corpo, onde a dor de um é a dor de todos, e a alegria de um é a celebração de todos. O amor fraternal é a marca que nos identifica como discípulos de Cristo.'
  },
  {
    number: '4º',
    title: 'Louvor e Adoração',
    description: 'O louvor e a adoração são armas de guerra e instrumentos de exaltação à Majestade Santa. Adoramos ao Senhor pela Sua essência e O louvamos pelos Seus feitos. Quando a igreja se levanta em adoração genuína, cadeias são quebradas, corações são curados e o ambiente é saturado pela presença manifesta do Espírito Santo.'
  }
];

export default function Pilares() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Background Image with Blur and Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.postimg.cc/G2WVGX4b/bg-1.jpg"
          alt="Background"
          fill
          className="object-cover blur-sm scale-110 opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-black/95 to-black" />
      </div>

      <div className="relative z-10 pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24 space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-black text-yellow-400 uppercase tracking-tighter leading-none">
              OS QUATRO PILARES FUNDAMENTAIS DA ADPMCP
            </h1>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-white/60 font-medium italic text-lg">
              <span>&quot;E perseveravam na doutrina dos apóstolos...&quot; — Atos 2:42</span>
              <span className="hidden md:block w-2 h-2 bg-yellow-400 rounded-full" />
              <span>&quot;Mas recebereis a virtude do Espírito Santo...&quot; — Atos 1:8</span>
            </div>
          </motion.div>

          {/* Pillars List */}
          <div className="space-y-32">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-start`}
              >
                <div className="shrink-0">
                  <span className="text-8xl md:text-9xl font-black text-white/10 leading-none select-none">
                    {pillar.number}
                  </span>
                </div>
                <div className="space-y-6 flex-1">
                  <h2 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-4">
                    <span className="text-yellow-400">{pillar.number}</span> {pillar.title}
                  </h2>
                  <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Final Call to Action / Verse */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-40 text-center border-t border-white/10 pt-20"
          >
            <p className="text-2xl md:text-3xl text-yellow-400 font-display italic">
              &quot;Edificados sobre o fundamento dos apóstolos e dos profetas, de que Jesus Cristo é a principal pedra da esquina.&quot;
            </p>
            <cite className="block mt-6 text-white/50 font-bold not-italic">— Efésios 2:20</cite>
          </motion.div>
        </div>
      </div>

      {/* Footer is handled by the layout, but we can add a specific white section if needed at the very bottom */}
      <div className="bg-white py-12 text-center">
        <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">
          ADPMCP — Ministério Comunhão e Plenitude
        </p>
      </div>
    </div>
  );
}
