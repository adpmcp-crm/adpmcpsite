'use client';

import { motion } from 'motion/react';
import { User, Users, ShieldCheck, Music2, Heart, GraduationCap, Baby, Users2, Megaphone, Cross, Home, Sparkles, HandHeart } from 'lucide-react';
import Image from 'next/image';

const leadership = [
  { name: 'Rev. Ananias Alberto', role: 'Pastor Presidente', image: 'https://i.postimg.cc/90F4CYBY/PR_presidente.jpg' },
  { name: 'Pr. Inácio Liunto', role: 'Vice Pastor Presidente', image: 'https://i.postimg.cc/3xtWFc2j/PR_presidente_2.jpg' },
  { name: 'Pr. Adão Zamba', role: 'Secretário Executivo', image: 'https://i.postimg.cc/tJSH6hR3/486628397_1066568592183337_3648900625288655328_n.jpg' },
  { name: 'Ev. Daniel Capewa', role: 'Tesoureiro Geral', image: 'https://i.postimg.cc/Dwv8sT4y/tesoureiro.jpg' },
  { name: 'Job Mutenha Zeferino', role: 'Dir. do Gab. do Pastor Presidente e do Dep. de Comunicação e Imagem', image: 'https://i.postimg.cc/gkQCPcx2/job_foto_meio_corpo.jpg' },
  { name: 'Diaconisa Laurinda Alberto', role: 'Dir. Departamento das Mulheres (Filhas de Sara)', image: 'https://i.postimg.cc/65q0hrNZ/PRa_presidente.jpg' },
  { name: 'Henriques Ernesto', role: 'Dir. Departamento dos Homens (Filhos de Abraão)', image: 'https://i.postimg.cc/0yg56W0h/Untitled_design_(3).jpg' },
  { name: 'Ev. Ramiro dos Santos', role: 'Dir. Departamento da Juventude', image: 'https://i.postimg.cc/25Z4QXs3/Untitled-design-(2).jpg' },
  { name: 'Silas Alberto', role: 'Dir. Departamento dos Adolescentes', image: 'https://i.postimg.cc/MZctJ7V1/507067175_1129468519226677_7266602074334767251_n.jpg' },
  { name: 'Morena Sabalo', role: 'Dir. Departamento das Crianças', image: 'https://i.postimg.cc/hGKbf6c9/morena.jpg' },
  { name: 'José Marcial', role: 'Dir. Departamento de Evangelismo e Missões', image: 'https://i.postimg.cc/4xC4KLQF/Untitled_design_(4).jpg' },
];

const departments = [
  { name: 'Crianças', icon: Baby },
  { name: 'Geração de Samuel (Adolescentes)', icon: Users2 },
  { name: 'Juventude', icon: Users },
  { name: 'Comunicação e Imagem (Mídia)', icon: Megaphone },
  { name: 'Filhas de Sara (Mulheres)', icon: Heart },
  { name: 'Filhos de Abraão (Homens)', icon: ShieldCheck },
  { name: 'Evangelismo e Missões', icon: Cross },
];

const ministries = [
  { name: 'Família', icon: Home },
  { name: 'Louvor e Adoração', icon: Music2 },
  { name: 'Ensino (Educação Cristã)', icon: GraduationCap },
  { name: 'Acção Social (Comunhão)', icon: HandHeart },
  { name: 'Cura e Libertação', icon: Sparkles },
];

export default function Departamentos() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-primary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Departamentos e Ministérios</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Nossa estrutura organizacional e liderança dedicada ao serviço do Reino.</p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">Direção da Igreja</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group hover:shadow-2xl transition-all"
              >
                <div className="relative h-80 bg-slate-200 overflow-hidden">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 grayscale hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 leading-tight">{leader.name}</h3>
                  <p className="text-primary font-medium text-sm uppercase tracking-wider">{leader.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">Nossos Departamentos</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:border-primary transition-all group"
              >
                <div className="w-14 h-14 bg-slate-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <dept.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-slate-800">{dept.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries Section */}
      <section className="section-padding bg-primary text-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Nossos Ministérios</h2>
            <div className="w-24 h-1 bg-white/30 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((min, index) => (
              <motion.div
                key={min.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 hover:bg-white/20 transition-all flex items-center gap-6"
              >
                <div className="w-16 h-16 bg-white text-primary rounded-2xl flex items-center justify-center shrink-0">
                  <min.icon size={32} />
                </div>
                <h4 className="text-2xl font-bold">{min.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
