'use client';

import { motion } from 'motion/react';
import { Target, Eye, Heart, ShieldCheck, Globe, Zap } from 'lucide-react';

export default function NossaMissao() {
  return (
    <div className="pt-24">
      <section className="bg-slate-900 text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Nossa Missão</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">O propósito que nos move e a visão que nos guia.</p>
        </div>
      </section>

      <section className="section-padding space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-6 p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <Target size={40} />
            </div>
            <h2 className="text-2xl font-bold">Nossa Missão</h2>
            <p className="text-slate-600">
              Nossa missão é fundamentada na devoção ao ensino da Palavra, na comunhão fraternal e na oração (Atos 2:42), impulsionados pelo poder do Espírito Santo para sermos testemunhas de Jesus Cristo em nossa cidade, província e até aos confins da terra (Atos 1:8).
            </p>
          </div>

          <div className="text-center space-y-6 p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto">
              <Eye size={40} />
            </div>
            <h2 className="text-2xl font-bold">Visão</h2>
            <p className="text-slate-600">
              Ser reconhecida como uma comunidade cristã vibrante, que vive o amor de Cristo de forma prática e influencia positivamente a sociedade.
            </p>
          </div>

          <div className="text-center space-y-6 p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto">
              <Heart size={40} />
            </div>
            <h2 className="text-2xl font-bold">Valores</h2>
            <p className="text-slate-600">
              Pautamos nossa conduta na Palavra de Deus, valorizando a família, a santidade, a oração e a transparência em todas as nossas ações.
            </p>
          </div>
        </div>

        <div className="bg-primary text-white p-12 rounded-[3rem] text-center space-y-8">
          <h2 className="text-3xl md:text-4xl">&quot;Ide por todo o mundo e pregai o evangelho a toda criatura.&quot;</h2>
          <p className="text-xl text-white/70">— Marcos 16:15</p>
        </div>
      </section>
    </div>
  );
}
