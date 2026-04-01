'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Utensils, GraduationCap, Home, BookOpen, Radio, Users, Hospital } from 'lucide-react';

const projects = [
  {
    title: 'Cesta Básica & Natal Solidário',
    desc: 'O programa Cesta Básica oferece apoio alimentar periódico a famílias carenciadas, garantindo segurança nutricional e alívio imediato em situações críticas. O projeto Natal Solidário atua especificamente na quadra festiva, suprindo necessidades pontuais e proporcionando um momento de esperança para famílias que enfrentam dificuldades severas.',
    icon: Utensils,
    image: 'https://i.postimg.cc/XvV1N5p7/602902139_1285244333649094_2056015259068736849_n.jpg',
    color: 'text-orange-500'
  },
  {
    title: 'Centro de Reabilitação',
    desc: 'Iniciativa dedicada à construção de um espaço especializado para a recuperação, tratamento e reintegração social de dependentes químicos e pessoas em vulnerabilidade extrema. O objetivo é oferecer acompanhamento clínico, espiritual e social, devolvendo ao indivíduo a capacidade de reconstruir sua vida com dignidade.',
    icon: Heart,
    image: 'https://picsum.photos/seed/rehab/800/600',
    color: 'text-red-500'
  },
  {
    title: 'Centro de Acolhimento Infantil',
    desc: 'Projeto voltado para crianças em risco social, oferecendo abrigo seguro, alimentação, educação, acompanhamento espiritual e proteção integral. A meta é resgatar vidas ainda na infância e criar condições para um futuro saudável e estruturado.',
    icon: Home,
    image: 'https://i.postimg.cc/3wKfrGWs/486790875_1065047295668800_4112983770911274657_n.jpg',
    color: 'text-blue-500'
  },
  {
    title: 'Centro de Acolhimento de Famílias',
    desc: 'Espaço destinado a amparar famílias carenciadas, oferecendo abrigo temporário, alimentação e suporte emocional e espiritual. O propósito é restabelecer estabilidade, restaurar dignidade e apoiar o recomeço.',
    icon: Users,
    image: 'https://i.postimg.cc/5tVyX4MK/595921188_1279840157522845_5939635598112763378_n.jpg',
    color: 'text-emerald-500'
  },
  {
    title: 'Escola Primária e Secundária',
    desc: 'Projeto de construção de uma instituição de ensino capaz de fornecer educação de qualidade, com valores cristãos, para crianças e adolescentes. A visão é formar estudantes academicamente sólidos, socialmente responsáveis e espiritualmente conscientes.',
    icon: BookOpen,
    image: 'https://picsum.photos/seed/school/800/600',
    color: 'text-indigo-500'
  },
  {
    title: 'Faculdade',
    desc: 'Planeamento e desenvolvimento de uma institution de ensino superior voltada para capacitação profissional, desenvolvimento humano e formação ética. O objetivo é ampliar oportunidades para jovens e adultos que desejam avançar academicamente e transformar comunidades.',
    icon: GraduationCap,
    image: 'https://picsum.photos/seed/university/800/600',
    color: 'text-purple-500'
  },
  {
    title: 'Visitas e Assistências',
    desc: 'Programas contínuos de apoio espiritual e material em prisões e hospitais, alcançando pessoas em dor, sofrimento ou privação de liberdade. A missão é levar esperança, consolo, oração, assistência humanitária e a mensagem restauradora do Evangelho.',
    icon: Hospital,
    image: 'https://i.postimg.cc/8cJNy9Sm/595297863-1279840260856168-738129134539827987-n.jpg',
    color: 'text-rose-500'
  },
  {
    title: 'Estação de Rádio e TV Evangélica',
    desc: 'Projeto de criação de meios de comunicação próprios — rádio e televisão evangélica — para ampliar o alcance da evangelização, fortalecer a educação cristã e influenciar a sociedade com conteúdo bíblico, ético e transformador.',
    icon: Radio,
    image: 'https://picsum.photos/seed/radio-tv/800/600',
    color: 'text-sky-500'
  }
];

export default function ProjetosSociais() {
  return (
    <div className="pt-24">
      <section className="bg-primary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold"
          >
            Projetos Sociais
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/80 max-w-4xl mx-auto"
          >
            Ministério Comunhão e Plenitude
          </motion.p>
        </div>
      </section>

      <section className="section-padding space-y-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-slate-800 font-display font-bold"
          >
            Restaurando Dignidade e Gerando Oportunidades
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg leading-relaxed"
          >
            Os Projetos Sociais do Ministério Comunhão e Plenitude existem para restaurar dignidade, gerar oportunidades e manifestar o amor de Cristo de forma prática nas comunidades. Cada iniciativa foi estruturada para responder a necessidades reais — espirituais, emocionais, materiais e estruturais — impactando crianças, jovens, adultos, famílias e pessoas em situação de vulnerabilidade.
          </motion.p>
          <div className="w-24 h-1 bg-secondary mx-auto" />
          <p className="text-primary font-bold uppercase tracking-widest text-sm">A seguir, a visão de cada projeto:</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group bg-white rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-72 overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 left-6 bg-white p-4 rounded-2xl shadow-lg z-10">
                  <project.icon className={project.color} size={32} />
                </div>
              </div>
              <div className="p-10 space-y-4 flex-1">
                <h3 className="text-2xl font-display font-bold text-slate-800 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-800 uppercase">Testemunhos</h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Facebook Video */}
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
              <iframe 
                src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fv%2F1CS2vX2G83%2F&show_text=0&width=560" 
                width="100%" 
                height="100%" 
                style={{ border: 'none', overflow: 'hidden' }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>

            {/* YouTube Video 1 */}
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/NPnrFzRGxpY"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* YouTube Video 2 */}
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/Mld_wfgcnlI"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-12 md:p-24 rounded-[4rem] text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-display font-bold">Quer ser um voluntário ou parceiro?</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">Sua ajuda pode mudar o destino de uma família. Junte-se a nós nesta missão de amor e transformação social.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <a 
                href="https://wa.me/244921652665" 
                target="_blank"
                className="bg-secondary text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-secondary transition-all shadow-xl transform hover:scale-105"
              >
                Quero Ajudar
              </a>
              <Link 
                href="/ofertas"
                className="border-2 border-white/20 text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white hover:text-slate-900 transition-all"
              >
                Fazer Doação
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
