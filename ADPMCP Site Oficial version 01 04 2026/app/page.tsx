'use client';

import HeroCarousel from '@/components/HeroCarousel';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { Youtube, Facebook, Instagram, Music2, ArrowRight, Calendar, Heart, UserPlus } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Headline (Carousel) */}
      <HeroCarousel />

      {/* 2. Breve Apresentação */}
      <section className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-secondary font-bold uppercase tracking-widest text-sm">Bem-vindo à ADPMCP</span>
          <h2 className="text-4xl md:text-5xl">Uma Família para Pertencer</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            A Assembleia de Deus Pentecostal Ministério Comunhão e Plenitude é um lugar de oração, comunhão e palavra. Sob a liderança do Rev. Ananias Alberto, buscamos viver o evangelho genuíno e impactar nossa comunidade com o amor de Cristo.
          </p>
          <div className="flex gap-4">
            <Link href="/quem-somos" className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-blue-900 transition-colors">
              Nossa História
            </Link>
            <Link href="/nossa-missao" className="border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
              Missão e Valores
            </Link>
          </div>
        </div>
        <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="https://i.postimg.cc/XNwG5X0T/489536713-1075974404576089-6388782070180316038-n.jpg"
            alt="Apresentação ADPMCP"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 3. ADPMCP News */}
      <section className="bg-slate-50 py-24">
        <div className="section-padding">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl">ADPMCP News</h2>
              <p className="text-slate-500">Fique por dentro das últimas novidades e agenda.</p>
            </div>
            <Link href="/news" className="text-primary font-bold flex items-center gap-2 hover:underline">
              Ver tudo <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* News 1: Books */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
            >
              <div className="relative h-48">
                <Image src="https://i.postimg.cc/xTn3Bvdj/Rev-Ananias-Alberto-b-OOKS-pub.jpg" alt="Livros Rev. Ananias" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 space-y-4">
                <span className="text-xs font-bold text-secondary uppercase">Destaque</span>
                <h3 className="text-xl font-bold leading-tight">Dupla de Livros do Rev. Ananias Alberto</h3>
                <p className="text-slate-500 text-sm line-clamp-2">&quot;Manual de Instrução para um Casamento Feliz&quot; e &quot;Filhos de Honra&quot;. Adquira já o seu.</p>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Calendar size={14} />
                  <span>Disponível na Livraria</span>
                </div>
              </div>
            </motion.div>

            {/* News 2: Crusade */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
            >
              <div className="relative h-48">
                <Image src="https://i.postimg.cc/Kv20xX02/IMG-8037.jpg" alt="Cruzada Cristo Vive" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 space-y-4">
                <span className="text-xs font-bold text-secondary uppercase">Eventos</span>
                <h3 className="text-xl font-bold leading-tight">Cruzada Evangelística Cristo Vive 6ª Edição</h3>
                <p className="text-slate-500 text-sm line-clamp-2">Prepare-se para a 6ª edição da Cruzada Cristo Vive em Matala. Um mover sobrenatural de Deus.</p>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Calendar size={14} />
                  <span>30 de Setembro, Matala</span>
                </div>
              </div>
            </motion.div>

            {/* News 3: New Temple */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
            >
              <div className="relative h-48">
                <Image src="https://picsum.photos/seed/temple-caconda/600/400" alt="Novo Templo Caconda" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 space-y-4">
                <span className="text-xs font-bold text-secondary uppercase">Expansão</span>
                <h3 className="text-xl font-bold leading-tight">Inauguração do Novo Templo em Caconda</h3>
                <p className="text-slate-500 text-sm line-clamp-2">Celebraremos a abertura de mais um alicerce da ADPMCP em Caconda. Junte-se a nós nesta festa.</p>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Calendar size={14} />
                  <span>12 de Abril, 2026</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Deseja se tornar membro da ADPMCP? (WhatsApp) */}
      <section className="bg-primary py-16 text-white overflow-hidden relative">
        <div className="section-padding flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl">Deseja se tornar parte da ADPMCP?</h2>
            <p className="text-white/80 text-lg">Faça parte desta família e cresça conosco no conhecimento de Deus.</p>
          </div>
          <a 
            href="https://wa.me/244921652665" 
            target="_blank" 
            className="bg-white text-primary px-10 py-4 rounded-full font-black text-lg hover:bg-secondary hover:text-white transition-all shadow-xl flex items-center gap-3"
          >
            Falar no WhatsApp <ArrowRight size={20} />
          </a>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      </section>

      {/* 5. Versículo do Mês */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="w-16 h-1 bg-secondary mx-auto" />
          <h2 className="text-2xl font-display italic text-slate-400 uppercase tracking-widest">Versículo do Mês</h2>
          <blockquote className="text-3xl md:text-5xl font-display font-medium leading-tight text-slate-800">
            &quot;Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.&quot;
          </blockquote>
          <cite className="block text-xl font-bold text-primary not-italic">— João 3:16</cite>
        </div>
      </section>

      {/* 6. Deseja aceitar a Jesus Cristo? (Salvation CTA) */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="section-padding text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-6">
            <Heart className="mx-auto text-accent" size={64} fill="currentColor" />
            <h2 className="text-4xl md:text-6xl">Deseja aceitar a Jesus Cristo como seu único salvador?</h2>
            <p className="text-slate-400 text-xl">Hoje é o dia da sua salvação. Dê o passo mais importante da sua vida.</p>
          </div>
          <Link 
            href="/nova-vida" 
            className="inline-block bg-accent hover:bg-red-600 text-white px-12 py-5 rounded-full font-black text-2xl transition-all transform hover:scale-105 shadow-2xl"
          >
            Sim, eu aceito!
          </Link>
        </div>
      </section>

      {/* 7. Inscreva-se no canal do Youtube */}
      <section className="section-padding bg-slate-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6 text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary">Assista Nossos Cultos</h2>
            <p className="text-slate-600 text-lg">
              Acompanhe nossas transmissões ao vivo e mensagens que irão edificar a sua vida. Inscreva-se no nosso canal para não perder nada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="https://www.youtube.com/channel/UCLqIahcNeRF7nmZrwcolR-w/" target="_blank" className="inline-flex items-center justify-center gap-3 bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg">
                <Youtube /> Inscrever-se no Canal
              </a>
              <Link href="/news" className="inline-flex items-center justify-center gap-3 border-2 border-primary text-primary px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-white transition-all">
                Ver Agenda Completa
              </Link>
            </div>
          </div>
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl bg-slate-200">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/Xgnl4xuddJ8?si=i0G_fVV3nJ9cZVhy" 
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* 8. Siga nossas redes sociais: Igreja */}
      <section className="bg-primary py-20 text-white overflow-hidden relative">
        <div className="section-padding flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-8 max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Siga nossas redes sociais: Igreja</h2>
            <p className="text-white/80 text-lg">
              Fique conectado com a ADPMCP em todas as plataformas e receba conteúdos diários de edificação.
            </p>
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <a href="https://www.facebook.com/adpmcomunhaoeplenitude" target="_blank" className="p-5 bg-white/10 rounded-2xl text-white hover:bg-white hover:text-primary transition-all shadow-xl"><Facebook size={40} /></a>
              <a href="https://www.instagram.com/adpmcomunhaoeplenitude/" target="_blank" className="p-5 bg-white/10 rounded-2xl text-white hover:bg-pink-600 hover:text-white transition-all shadow-xl"><Instagram size={40} /></a>
              <a href="https://www.youtube.com/channel/UCLqIahcNeRF7nmZrwcolR-w/" target="_blank" className="p-5 bg-white/10 rounded-2xl text-white hover:bg-red-600 hover:text-white transition-all shadow-xl"><Youtube size={40} /></a>
              <a href="https://www.tiktok.com/@tvplenitue_mcp" target="_blank" className="p-5 bg-white/10 rounded-2xl text-white hover:bg-black hover:text-white transition-all shadow-xl"><Music2 size={40} /></a>
            </div>
          </div>
          <div className="relative w-full lg:w-1/3 aspect-square max-w-md">
            <div className="absolute inset-0 bg-secondary rounded-3xl rotate-6 opacity-20" />
            <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image src="https://i.postimg.cc/YCNWw9d6/492437501-1086328533540676-4360853648372619767-n.jpg" alt="Igreja Social" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Siga nossas redes sociais: Reverendo Ananias Alberto */}
      <section className="bg-slate-900 py-20 text-white overflow-hidden relative">
        <div className="section-padding flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="space-y-8 max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Rev. Ananias Alberto</h2>
            <p className="text-slate-400 text-lg">
              Acompanhe o ministério e as mensagens do nosso Pastor Presidente em suas redes oficiais.
            </p>
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <a href="https://www.facebook.com/rev.ananiasalberto/" target="_blank" className="p-5 bg-white/5 rounded-2xl text-white hover:bg-primary hover:text-white transition-all shadow-xl"><Facebook size={32} /></a>
              <a href="https://www.instagram.com/rev.ananiasalberto/" target="_blank" className="p-5 bg-white/5 rounded-2xl text-white hover:bg-pink-600 hover:text-white transition-all shadow-xl"><Instagram size={32} /></a>
              <a href="https://www.youtube.com/@revananiasalberto" target="_blank" className="p-5 bg-white/5 rounded-2xl text-white hover:bg-red-600 hover:text-white transition-all shadow-xl"><Youtube size={32} /></a>
              <a href="https://www.tiktok.com/@reverendoananiasalberto" target="_blank" className="p-5 bg-white/5 rounded-2xl text-white hover:bg-black hover:text-white transition-all shadow-xl"><Music2 size={32} /></a>
            </div>
          </div>
          <div className="relative w-full lg:w-1/3 aspect-square max-w-md">
            <div className="absolute inset-0 bg-primary rounded-3xl -rotate-6 opacity-20" />
            <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image src="https://i.postimg.cc/xd30pVp1/IMG-20220321-WA0034.png" alt="Rev. Ananias Social" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Nossos Cultos: Agenda Semanal */}
      <section className="section-padding">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl">Nossos Cultos</h2>
          <p className="text-slate-500">Junte-se a nós em adoração durante a semana.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { day: 'Ter', title: 'Louvor e Palavra', time: '16:00' },
            { day: 'Qua', title: 'Filhas de Sara', time: '09:00' },
            { day: 'Qui', title: 'Culto da Vitória', time: '16:00' },
            { day: 'Sex', title: 'Encontro de Homens', time: '16:00' },
            { day: 'Sab', title: 'Culto de Libertação', time: '06:00' },
            { day: 'Dom', title: 'Família / EBD / Palavra', time: '07:00 / 09:30 / 10:30' },
          ].map((item) => (
            <div key={item.day} className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 hover:border-primary transition-colors group">
              <span className="block text-3xl font-black text-slate-300 group-hover:text-primary transition-colors">{item.day}</span>
              <div className="h-px bg-slate-100 w-full" />
              <p className="font-bold text-sm">{item.title}</p>
              <p className="text-primary font-black text-xs">{item.time}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
