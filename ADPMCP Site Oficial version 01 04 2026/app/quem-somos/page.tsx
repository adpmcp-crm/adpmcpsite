'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function QuemSomos() {
  return (
    <div className="pt-24">
      <section className="bg-primary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Quem Somos</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Conheça a história, missão e os valores que guiam a ADPMCP.</p>
        </div>
      </section>

      <section className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl text-primary">Nossa História</h2>
            <p className="text-slate-600 leading-relaxed">
              A Assembleia de Deus Pentecostal Ministério Comunhão e Plenitude nasceu de um chamado ardente no coração do Rev. Ananias Alberto entre 1999-2001, depois de mudado de cidade por motivos estudo, mas Deus tinha outro plano para sua vida. Apesar de ter começado muito jovem como celula de oração pertecente ao Ministério Kilamba Kiaxi sedeado em Luanda, só em 2021 ganhou automonia 20 depois, passando pelo processo de crescimento desde célula à Ministério. Desde o seu início, a igreja tem sido um farol de esperança e transformação, atualmente conta com 25 filiais distribuidas em vários pontos de Angola e não só.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-secondary">Missão</h3>
              <p className="text-sm text-slate-600">Pregar o evangelho de Jesus Cristo a toda criatura, fazendo discípulos e estabelecendo o Reino de Deus na terra.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-secondary">Visão</h3>
              <p className="text-sm text-slate-600">Ser uma igreja relevante, acolhedora e multiplicadora, impactando gerações através da palavra e do poder do Espírito Santo.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl text-primary">Nossos Valores</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Fidelidade Bíblica', 'Amor ao Próximo', 'Integridade', 'Excelência no Serviço', 'Comunhão', 'Evangelismo'].map((valor) => (
                <li key={valor} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  {valor}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="https://i.postimg.cc/G2WVGX4b/bg-1.jpg"
            alt="História ADPMCP"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </div>
  );
}
