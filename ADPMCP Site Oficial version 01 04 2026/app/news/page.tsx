'use client';

import { motion } from 'motion/react';
import { Calendar, Mail, ArrowRight, Bell, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const events = [
  { date: '05 Abr', title: 'Culto Especial da Páscoa', time: 'Todo o dia', location: 'Todos os Templos' },
  { date: '12 Abr', title: 'Inauguração do Novo Tempo', time: '09:00', location: 'Caconda' },
  { date: '21-26 Abr', title: 'Semana da Geração da Palavra', time: '18:00', location: 'Templo Sede' },
  { date: '29-30 Mai', title: 'Semana do Ministério da Mídia', time: '18:00', location: 'Templo Sede' },
  { date: '31 Mai', title: 'Culto da Virada', time: '22:00', location: 'Templo Sede' },
  { date: '04 Jul', title: '2º Baptismo nas águas do Ano', time: '08:00', location: 'Humpata' },
  { date: '05 Jul', title: 'Ceia da Família Plenitude', time: '09:00', location: 'Templo Sede' },
  { date: '26 Jul', title: 'Aniversário do Pastor Presidente', time: '09:00', location: 'Local Pendente' },
  { date: '30 Set', title: 'Cruzada Cristo Vive 6ª Edição', time: '17:00', location: 'Matala' },
  { date: '19 Dez', title: 'Cumprimento de Fim de Ano', time: '15:00', location: 'Templo Sede' },
  { date: '25 Dez', title: 'Culto Especial de Natal', time: '09:00', location: 'Templo Sede' },
  { date: 'Dez', title: 'Conferência de Mulheres', time: '18:00', location: 'Templo Sede' },
];

export default function NewsPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };
  return (
    <div className="pt-24">
      <section className="bg-slate-900 text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">ADPMCP News</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">Agenda, notícias e novidades da nossa igreja.</p>
        </div>
      </section>

      <section className="section-padding grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main News Feed */}
        <div className="lg:col-span-2 space-y-12">
          {[
            {
              date: '29 Março, 2026',
              title: 'Mais de 600 mulheres reunidas no encerramento da semana especial',
              desc: 'No passado dia 29 de Março, mais de 600 mulheres estiveram reunidas para celebrar o encerramento da semana especial da mulher. Foi um momento de grande mover espiritual e comunhão.',
              link: 'https://www.facebook.com/adpmcomunhaoeplenitude/posts/pfbid0y2CPJDVajmtVNo6hu8Lsy2qaDwrmMqPGdHUEJ3KZUHSyJNukr9iXEyZAydBLR57sl?__cft__[0]=AZYuIzaIvNZET7jVdcH5y6LdBampJa1KmpQlyyUKU3R8nKkrCWvAinq8wqfLKJZ_axOZMv_2CTOmdc6Vwtl0kxH5Rd7WQJ6IOGpwRSrBoMol9ttT_IjtV4xyoX8Rf8MePvqkfZZbef6T3u-Uf24TaRmK&__tn__=*F',
              image: 'https://i.postimg.cc/GhCvkQKp/2026-03-29-09-54-(1).jpg'
            },
            {
              date: '05 Abril, 2026',
              title: 'Culto Especial de Celebração da Páscoa',
              desc: 'Junte-se a nós no dia 05 de Abril no Templo Sede para um culto especial de celebração da Páscoa. Vamos celebrar a ressurreição de Cristo com louvor e adoração.',
              link: 'https://www.facebook.com/photo/?fbid=1367745842065609&set=a.188719243301614',
              image: 'https://i.postimg.cc/Vv5B2LSj/2.jpg'
            },
            {
              date: '17-19 Abril, 2026',
              title: '3 Dias de Glória com o Departamento de Adolescentes',
              desc: 'Venha viver 3 dias de Glória com o Departamento de Adolescentes da ADPMCP. Um tempo de renovo e fortalecimento para a nova geração.',
              link: '#',
              image: 'https://i.postimg.cc/8PRB33cx/ADPMCP-DEPARTAMENTO-DE-ADOLECESTE-3-DIAS.jpg'
            }
          ].map((news, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6">
                <Image 
                  src={news.image} 
                  alt={news.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm font-bold text-secondary uppercase">
                  <span>Notícias</span>
                  <span className="text-slate-300">•</span>
                  <span>{news.date}</span>
                </div>
                <h2 className="text-3xl md:text-4xl group-hover:text-primary transition-colors leading-tight">{news.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {news.desc}
                </p>
                <a 
                  href={news.link} 
                  target={news.link !== '#' ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
                >
                  Ler matéria completa <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-12">
          {/* Agenda */}
          <div className="bg-slate-50 p-8 rounded-[2rem] space-y-8">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Calendar className="text-primary" /> Agenda Próxima
            </h3>
            <div className="space-y-6">
              {events.map((event, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="bg-primary text-white p-3 rounded-xl text-center min-w-[60px]">
                    <span className="block text-lg font-black leading-none">{event.date.split(' ')[0]}</span>
                    <span className="text-[10px] uppercase font-bold">{event.date.split(' ')[1]}</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800">{event.title}</h4>
                    <p className="text-xs text-slate-500">{event.time} • {event.location}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 border-2 border-primary text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
              Ver Agenda Completa
            </button>
          </div>

          {/* Newsletter */}
          <div className="bg-primary text-white p-8 rounded-[2rem] space-y-6">
            <Bell size={40} className="text-secondary" />
            <h3 className="text-2xl font-bold">Newsletter</h3>
            <p className="text-white/70 text-sm">Receba as novidades da ADPMCP diretamente no seu e-mail.</p>
            
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 p-6 rounded-xl border border-white/20 text-center space-y-2"
              >
                <CheckCircle2 className="mx-auto text-secondary" size={32} />
                <p className="font-bold">Inscrição realizada!</p>
                <p className="text-xs text-white/60">Obrigado por se conectar conosco.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-3">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail" 
                  required
                  className="w-full p-4 bg-white/10 border border-white/20 rounded-xl outline-none focus:bg-white/20 transition-all placeholder:text-white/40"
                />
                <button 
                  type="submit"
                  className="w-full py-4 bg-secondary text-white rounded-xl font-bold shadow-lg hover:bg-amber-500 transition-all"
                >
                  Inscrever-se
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
