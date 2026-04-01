'use client';

import { motion } from 'motion/react';
import { Globe, Users, Zap, Heart, Youtube, Facebook, Instagram, Music2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CristoVive() {
  return (
    <div className="pt-20">
      {/* 1. Capa (Hero) */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <Image 
          src="https://i.postimg.cc/Kv20xX02/IMG-8037.jpg" 
          alt="Cruzada Cristo Vive" 
          fill 
          className="object-cover opacity-50"
          referrerPolicy="no-referrer"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        <div className="relative z-10 text-center space-y-8 px-6 max-w-5xl">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-8xl font-display font-black text-white uppercase tracking-tighter leading-none">
              Cruzada Evangelística <br />
              <span className="text-secondary">Cristo Vive</span>
            </h1>
            <p className="text-xl md:text-3xl text-white/90 font-medium max-w-4xl mx-auto leading-tight">
              Uma missão para apresentar Jesus, salvar almas, libertar cativos e manifestar o Reino de Deus.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Link 
              href="/ofertas" 
              className="inline-flex items-center gap-3 bg-secondary hover:bg-white hover:text-secondary text-white px-10 py-5 rounded-full font-black text-xl transition-all transform hover:scale-105 shadow-2xl"
            >
              FAÇA UMA DOAÇÃO OU SEJA PARCEIRO <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Texto de Apresentação */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-lg md:text-xl text-slate-700 leading-relaxed text-justify font-light"
          >
            <p>
              A Cruzada Evangelística Cristo Vive é um movimento missionário dedicado a proclamar Jesus Cristo, salvar almas, libertar cativos e manifestar o Reino de Deus com poder, impacto e urgência espiritual. Fundada oficialmente em 2022 pelo Reverendo Ananias Alberto, a cruzada surge como cumprimento direto de uma série de visões recebidas por ele entre 2001 e 2008, nas quais se via pregando o Evangelho para multidões reunidas em grandes estádios de futebol. Embora inicialmente acompanhadas de dúvidas e incertezas, essas revelações tornaram-se a base profética de um projeto que, quando chegou o tempo determinado por Deus, manifestou-se de forma extraordinária e inquestionável.
            </p>
            <p>
              Desde a sua primeira edição e a saída intencional das quatro paredes da igreja, a Cruzada Evangelística Cristo Vive tornou-se um dos eventos evangelísticos mais expressivos da região, alcançando mais de 200 mil pessoas — presencialmente e online — num curto espaço de tempo. As realizações ocorreram em duas cidades angolanas: Lubango, que já recebeu quatro edições, e Humpata, com uma edição que marcou profundamente a comunidade local.
            </p>
            <p>
              A missão central do movimento é clara e inegociável: apresentar Jesus Cristo como Senhor e Salvador, conduzindo homens e mulheres ao novo nascimento. De forma complementar, a cruzada atua com ênfase em libertação, cura e manifestações sobrenaturais do poder de Deus, reafirmando o impacto transformador do Evangelho na vida humana.
            </p>
            <p>
              Dentro da programação, destaca-se também a Conferência de Pastores e Líderes, estruturada para capacitar ministros, obreiros e lideranças cristãs. O propósito é formar homens e mulheres preparados para expandir o Reino de Deus nas suas comunidades, igrejas e cidades, fortalecendo o corpo de Cristo e ampliando a influência do Evangelho.
            </p>
            <p>
              A Cruzada Evangelística Cristo Vive permanece como um movimento de fé, coragem e obediência, convocando multidões para um encontro real com Cristo e impulsionando líderes para cumprir o mandato de Marcos 16:15: “Ide por todo o mundo e pregai o Evangelho a toda criatura.”
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Impacto em Números */}
      <section className="bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        </div>
        
        <div className="section-padding relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-widest">Impacto do Reino</h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Metas de almas', value: '+100 milhões', icon: Users },
              { label: 'Metas de países', value: '+40', icon: Globe },
              { label: 'Cruzadas Realizadas', value: '5', icon: Zap },
              { label: 'Voluntários', value: '+1000', icon: Heart },
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center space-y-4 hover:bg-white/10 transition-all"
              >
                <stat.icon className="mx-auto text-secondary" size={40} />
                <div className="space-y-1">
                  <span className="block text-4xl md:text-5xl font-black text-white">{stat.value}</span>
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vídeos (Documentário e Testemunhos) */}
      <section className="section-padding bg-slate-50">
        <div className="space-y-24 max-w-6xl mx-auto">
          {/* Mini Documentário */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-secondary" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Mini Documentário</h2>
            </div>
            <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl bg-black">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/YuFB829wdaM" 
                title="Mini Documentário Cruzada Cristo Vive"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Testemunhos */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-secondary" />
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary uppercase tracking-tight">Testemunhos Impactantes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: '1tHjmEWZ2Eg', title: 'Testemunho 1' },
                { id: 'zIMyO_OP3yg', title: 'Testemunho 2' },
                { id: 'PKgh_p6sXrY', title: 'Testemunho 3' },
              ].map((video, index) => (
                <motion.div 
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg bg-black">
                    <iframe 
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${video.id}`} 
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <h4 className="font-bold text-slate-800 text-center uppercase tracking-widest text-sm">{video.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Redes Sociais e Doação */}
      <section className="bg-primary py-24 text-white">
        <div className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-display font-bold">Siga a Cruzada</h2>
              <p className="text-white/70 text-xl max-w-xl">
                Acompanhe o mover de Deus em tempo real através das nossas redes oficiais.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <a href="https://www.facebook.com/cruzadacristovive/" target="_blank" className="p-6 bg-white/10 rounded-3xl text-white hover:bg-white hover:text-primary transition-all shadow-xl group">
                <Facebook size={48} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.instagram.com/cruzadacristovive/" target="_blank" className="p-6 bg-white/10 rounded-3xl text-white hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-600 hover:text-white transition-all shadow-xl group">
                <Instagram size={48} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.youtube.com/@revananiasalberto" target="_blank" className="p-6 bg-white/10 rounded-3xl text-white hover:bg-red-600 hover:text-white transition-all shadow-xl group">
                <Youtube size={48} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.tiktok.com/@reverendoananiasalberto" target="_blank" className="p-6 bg-white/10 rounded-3xl text-white hover:bg-black hover:text-white transition-all shadow-xl group">
                <Music2 size={48} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-12 text-slate-900 space-y-8 shadow-2xl text-center">
            <div className="space-y-4">
              <h3 className="text-3xl font-display font-bold text-primary">Seja um Parceiro</h3>
              <p className="text-slate-600">
                Sua oferta ajuda a financiar as cruzadas, levar o evangelho a lugares remotos e transformar milhares de vidas.
              </p>
            </div>
            <Link 
              href="/ofertas" 
              className="block w-full bg-secondary text-white py-6 rounded-2xl font-black text-2xl hover:bg-primary transition-all shadow-xl flex items-center justify-center gap-4"
            >
              FAZER UMA DOAÇÃO <ArrowRight />
            </Link>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
              Cruzada Evangelística Cristo Vive &copy; 2026
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
