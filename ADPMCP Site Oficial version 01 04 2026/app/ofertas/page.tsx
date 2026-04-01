'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Landmark, QrCode, Heart, CheckCircle2 } from 'lucide-react';

const purposes = [
  'Oferta',
  'Dízimo',
  'Manutenção/Abetura do Templo',
  'Mídia (Comunicação e Imagem)',
  'Evangelismo e Missões',
  'Cruzada Evangelística Cristo Vive'
];

export default function Ofertas() {
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);

  const handleDonate = (method: string) => {
    if (!selectedPurpose) {
      alert('Por favor, selecione a finalidade da doação.');
      return;
    }
    
    // Simulate WhatsApp notification
    const message = `Olá! Acabei de realizar uma doação via ${method}.\nFinalidade: ${selectedPurpose}\nValor: ${amount || 'Não especificado'}`;
    const whatsappUrl = `https://wa.me/244921652665?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    setStep(3);
  };

  return (
    <div className="pt-24">
      <section className="bg-primary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Ofertas e Dízimos</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Contribua com a obra de Deus e seja um canal de bênçãos.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100 space-y-8">
              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold">1. Selecione a Finalidade</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {purposes.map((p) => (
                        <button
                          key={p}
                          onClick={() => setSelectedPurpose(p)}
                          className={`p-4 rounded-xl text-left border-2 transition-all font-medium ${
                            selectedPurpose === p 
                              ? 'border-primary bg-primary/5 text-primary' 
                              : 'border-slate-100 bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold">2. Valor (Opcional)</h2>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">KZ / R$</span>
                      <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0,00"
                        className="w-full p-4 pl-16 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    disabled={!selectedPurpose}
                    className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-900 transition-all disabled:opacity-50"
                  >
                    Próximo Passo
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <button onClick={() => setStep(1)} className="text-primary font-bold hover:underline">← Voltar</button>
                  
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold">3. Escolha o Método de Pagamento</h2>
                    <p className="text-slate-600">
                      Se estiver fora de Angola use IBAN, Brasil use PIX, se for internacional Paypal ou Cartão de Crédito.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button 
                      onClick={() => {
                        window.open('https://buymeacoffee.com/adpmcponline', '_blank');
                        handleDonate('Cartão (Buy Me a Coffee)');
                      }}
                      className="flex items-center gap-4 p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 hover:border-primary transition-all group"
                    >
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                        <CreditCard />
                      </div>
                      <div className="text-left">
                        <span className="font-bold block">Cartão de Crédito</span>
                        <span className="text-xs text-slate-500">Via Buy Me a Coffee (USD)</span>
                      </div>
                    </button>
                    
                    <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary">
                          <Landmark />
                        </div>
                        <span className="font-bold">PayPal</span>
                      </div>
                      <p className="text-xs text-slate-600">Envie para: <br/><strong className="text-primary">contacto@adpmcp.org</strong></p>
                      <button 
                        onClick={() => handleDonate('PayPal')}
                        className="w-full bg-primary text-white py-2 rounded-lg text-xs font-bold"
                      >
                        Notificar após envio
                      </button>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary">
                          <QrCode />
                        </div>
                        <span className="font-bold">PIX</span>
                      </div>
                      <p className="text-xs text-slate-600">Envie para: <br/><strong className="text-primary">contacto@adpmcp.org</strong></p>
                      <button 
                        onClick={() => handleDonate('PIX')}
                        className="w-full bg-primary text-white py-2 rounded-lg text-xs font-bold"
                      >
                        Notificar após envio
                      </button>
                    </div>
                  </div>

                  <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                    <p className="text-amber-800 text-sm">
                      <strong>Nota:</strong> Só depois de confirmar o envio é que deve notificar no WhatsApp para validação.
                    </p>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-3xl font-bold">Deus abençoe sua oferta!</h2>
                  <p className="text-slate-500 max-w-md mx-auto">Sua contribuição foi registrada e a notificação foi enviada. Obrigado por apoiar a obra de Deus.</p>
                  <button onClick={() => setStep(1)} className="bg-primary text-white px-8 py-3 rounded-full font-bold">Fazer outra doação</button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bank Info Section */}
          <div className="space-y-8">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Landmark className="text-secondary" /> Dados Bancários
              </h2>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Banco BFA (Angola)</p>
                  <p className="font-bold text-lg">Banco BFA</p>
                  <p className="text-sm text-white/60">IBAN AKz: AO06 0006 0000 0385 5072 3014 1</p>
                  <p className="text-sm text-white/60">IBAN EUR: AO06 0006 0000 0385 5072 3111 1</p>
                </div>
                
                <div className="h-px bg-white/10 w-full" />

                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-widest text-white/40 font-bold">Internacional</p>
                  <p className="font-bold text-lg">SWIFT / BIC</p>
                  <p className="text-sm text-white/60">Código: BFMXAOLU</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary p-8 rounded-3xl shadow-xl text-white text-center space-y-4">
              <Heart size={40} className="mx-auto" fill="currentColor" />
              <p className="font-medium italic">&quot;Cada um contribua segundo propôs no seu coração; não com tristeza, ou por necessidade; porque Deus ama ao que dá com alegria.&quot;</p>
              <p className="font-bold">— 2 Coríntios 9:7</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
