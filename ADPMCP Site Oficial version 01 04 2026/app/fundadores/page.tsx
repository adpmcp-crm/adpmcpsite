'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function Fundadores() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Background Image with Blur and Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.postimg.cc/G2WVGX4b/bg-1.jpg"
          alt="Background"
          fill
          className="object-cover blur-md scale-110 opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-black/95 to-black" />
      </div>

      <div className="relative z-10 pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-6">
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-black text-yellow-400 uppercase tracking-tighter leading-none">
              NOSSOS FUNDADORES
            </h1>
          </motion.div>

          {/* Couple Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl mb-20 border border-white/10"
          >
            <Image 
              src="https://i.postimg.cc/rsnDmRnX/casal_pr.jpg" 
              alt="Rev. Ananias e Diaconisa Laurinda Alberto" 
              fill 
              className="object-cover" 
              referrerPolicy="no-referrer" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <p className="text-2xl font-bold">Rev. Ananias e Diaconisa Laurinda Alberto</p>
              <p className="text-yellow-400 font-medium uppercase tracking-widest text-sm">Fundadores da ADPMCP</p>
            </div>
          </motion.div>

          {/* Bio Content */}
          <div className="space-y-12 text-white/90 text-lg md:text-xl leading-relaxed font-light">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              O Reverendo Ananias Alberto é o fundador e presidente do Ministério Comunhão e Plenitude, sediado no bairro Casa-Verde, por detrás do condomínio Mapunda Residence, em Lubango, Angola. Teólogo, pastor, conferencista e escritor, é autor das obras “Filhos de Honra” e “Manual de Instrução para um Casamento Feliz”, materiais de referência no ensino cristão sobre ética, relacionamento e vida espiritual.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Já lá se vão mais de 20 anos de ministério. A sua jornada ministerial teve início em 2001, quando, movido por um forte chamado pastoral, liderou a formação de um Ponto de Pregação da ADP – Ministério Kilamba Kiaxi, estabelecido inicialmente na casa de um dos membros, em Lubango. O trabalho, marcado por constância, ensino sólido e discipulado, cresceu progressivamente até tornar-se uma igreja estruturada. Após duas décadas de expansão, o ministério recebeu autonomia em 8 de Maio de 2021, assumindo a designação Ministério Comunhão e Plenitude, fundamentado nos pilares bíblicos de Atos 2:42 e na revelação de Cristo como o “Alfa e Ômega” (Apocalipse 1:8).
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Sob a liderança visionária do Rev. Ananias Alberto, o ministério consolidou uma cultura de formação espiritual, serviço comunitário e expansão missionária, alcançando atualmente mais de 24 filiais dentro e fora da província. A sua atuação pastoral é reconhecida pela ênfase em discipulado, unidade e maturidade espiritual, alinhada ao compromisso de desenvolver uma igreja forte, bíblica e centrada em Cristo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="pt-8 border-t border-white/10"
            >
              <h2 className="text-3xl font-bold text-yellow-400 mb-6 uppercase">Liderança Feminina</h2>
              <p>
                Ao lado do seu esposo, serve a Diaconisa Laurinda Alberto, cofundadora do ministério e Diretora do Departamento Filhas de Sara, estrutura dedicada ao ensino e capacitação espiritual de mulheres cristãs. Com postura firme, sensível e estratégica, Laurinda Alberto tornou-se uma referência em liderança feminina na igreja contemporânea angolana, atuando na mentoria, aconselhamento e fortalecimento de famílias e ministérios locais.
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-2xl font-medium text-white text-center pt-12 italic"
            >
              Juntos, o Rev. Ananias Alberto e a Diaconisa Laurinda Alberto presidem o Ministério Comunhão e Plenitude com dedicação, integridade e visão apostólica, conduzindo um movimento cristão comprometido com o evangelho, a formação de discípulos e a expansão do Reino de Deus em Angola e além-fronteiras.
            </motion.p>
          </div>
        </div>
      </div>

      {/* White Footer Section */}
      <div className="bg-white py-12 text-center">
        <p className="text-slate-400 text-sm font-medium uppercase tracking-widest">
          ADPMCP — Ministério Comunhão e Plenitude
        </p>
      </div>
    </div>
  );
}
