'use client';

import { motion } from 'motion/react';
import { Heart, UserPlus, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function NovaVida() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      <section className="bg-accent text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Nova Vida em Cristo</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Parabéns pela melhor decisão da sua vida! Estamos aqui para caminhar com você.</p>
        </div>
      </section>

      <section className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl text-slate-800">O que acontece agora?</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Aceitar a Jesus é apenas o começo de uma jornada incrível. Você agora é uma nova criatura e tem uma família espiritual pronta para te apoiar.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { icon: Heart, title: 'Você é Amado', desc: 'Deus te aceita exatamente como você está e tem planos maravilhosos para você.' },
              { icon: UserPlus, title: 'Faça Parte', desc: 'Junte-se a um pequeno grupo e comece a estudar a Bíblia com outros irmãos.' },
              { icon: MessageCircle, title: 'Fale com Deus', desc: 'A oração é sua conversa diária com o Pai. Comece hoje mesmo.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="w-14 h-14 bg-white text-accent rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                  <item.icon size={28} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-12 border border-slate-100">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 text-center mb-8">
                <h3 className="text-3xl font-bold">Faça parte da Igreja</h3>
                <p className="text-slate-500">Preencha os dados abaixo para entrarmos em contato.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">Nome Completo</label>
                  <input required type="text" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">WhatsApp / Telefone</label>
                  <input required type="tel" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">E-mail</label>
                  <input type="email" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase">Endereço / Bairro</label>
                  <input required type="text" className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-accent" />
                </div>
              </div>

              <button type="submit" className="w-full bg-accent text-white py-5 rounded-xl font-bold text-lg hover:bg-red-600 transition-all shadow-lg">
                Enviar Cadastro
              </button>
            </form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-3xl font-bold">Cadastro Recebido!</h2>
              <p className="text-slate-500">Seja bem-vindo à nossa família. Em breve um de nossos líderes entrará em contato com você.</p>
              <button onClick={() => setSubmitted(false)} className="text-accent font-bold hover:underline">Fazer outro cadastro</button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
