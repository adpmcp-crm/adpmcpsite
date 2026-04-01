'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, ChevronRight } from 'lucide-react';

const locations: Record<string, Record<string, any[]>> = {
  'Angola': {
    'Cuando': [
      { name: 'Templo ADPMCP - Cuando', address: 'Cuando, Angola', phone: '+244 921 652 665' }
    ],
    'Cubango': [
      { name: 'Templo ADPMCP - Cubango', address: 'Cubango, Angola', phone: '+244 921 652 665' }
    ],
    'Cuanza Sul': [
      { name: 'Templo ADPMCP - Cuanza Sul', address: 'Cuanza Sul, Angola', phone: '+244 921 652 665' }
    ],
    'Cunene': [
      { name: 'Templo ADPMCP - Cunene', address: 'Cunene, Angola', phone: '+244 921 652 665' }
    ],
    'Huíla': [
      { name: 'Templo Sede - Lubango', address: 'Bairro Casa Verde, Lubango, Huíla', phone: '+244 921 652 665' },
      { name: 'Congregação Mapunda', address: 'Mapunda, Lubango, Huíla', phone: '+244 921 652 665' }
    ],
    'Lunda Sul': [
      { name: 'Templo ADPMCP - Lunda Sul', address: 'Lunda Sul, Angola', phone: '+244 921 652 665' }
    ],
    'Moxico': [
      { name: 'Templo ADPMCP - Moxico', address: 'Moxico, Angola', phone: '+244 921 652 665' }
    ],
    'Moxico Leste/Cassai': [
      { name: 'Templo ADPMCP - Moxico Leste', address: 'Moxico Leste, Angola', phone: '+244 921 652 665' }
    ],
    'Namibe': [
      { name: 'Templo ADPMCP - Namibe', address: 'Namibe, Angola', phone: '+244 921 652 665' }
    ]
  },
  'Cabo Verde': {
    'Ilha de Santiago': [{ name: 'Núcleo ADPMCP - Praia', address: 'Praia, Ilha de Santiago', phone: '+244 921 652 665' }],
    'Ilha de São Vicente': [{ name: 'Núcleo ADPMCP - Mindelo', address: 'Mindelo, Ilha de São Vicente', phone: '+244 921 652 665' }],
    'Ilha do Sal': [{ name: 'Núcleo ADPMCP - Espargos', address: 'Espargos, Ilha do Sal', phone: '+244 921 652 665' }],
    'Ilha da Boa Vista': [{ name: 'Núcleo ADPMCP - Sal Rei', address: 'Sal Rei, Ilha da Boa Vista', phone: '+244 921 652 665' }],
    'Ilha do Fogo': [{ name: 'Núcleo ADPMCP - São Filipe', address: 'São Filipe, Ilha do Fogo', phone: '+244 921 652 665' }]
  },
  'Guiné-Bissau': {
    'Bissau': [{ name: 'Núcleo ADPMCP - Bissau', address: 'Bissau, Guiné-Bissau', phone: '+244 921 652 665' }],
    'Bafatá': [{ name: 'Núcleo ADPMCP - Bafatá', address: 'Bafatá, Guiné-Bissau', phone: '+244 921 652 665' }],
    'Gabu': [{ name: 'Núcleo ADPMCP - Gabu', address: 'Gabu, Guiné-Bissau', phone: '+244 921 652 665' }]
  },
  'Moçambique': {
    'Maputo': [{ name: 'Núcleo ADPMCP - Maputo', address: 'Maputo, Moçambique', phone: '+244 921 652 665' }],
    'Beira (Sofala)': [{ name: 'Núcleo ADPMCP - Beira', address: 'Beira, Sofala', phone: '+244 921 652 665' }],
    'Nampula': [{ name: 'Núcleo ADPMCP - Nampula', address: 'Nampula, Moçambique', phone: '+244 921 652 665' }],
    'Tete': [{ name: 'Núcleo ADPMCP - Tete', address: 'Tete, Moçambique', phone: '+244 921 652 665' }],
    'Quelimane (Zambézia)': [{ name: 'Núcleo ADPMCP - Quelimane', address: 'Quelimane, Zambézia', phone: '+244 921 652 665' }]
  },
  'São Tomé e Príncipe': {
    'São Tomé': [{ name: 'Núcleo ADPMCP - São Tomé', address: 'São Tomé, São Tomé e Príncipe', phone: '+244 921 652 665' }],
    'Príncipe': [{ name: 'Núcleo ADPMCP - Príncipe', address: 'Santo António, Príncipe', phone: '+244 921 652 665' }]
  },
  'Guiné Equatorial': {
    'Malabo': [{ name: 'Núcleo ADPMCP - Malabo', address: 'Malabo, Bioko Norte', phone: '+244 921 652 665' }],
    'Bata': [{ name: 'Núcleo ADPMCP - Bata', address: 'Bata, Litoral', phone: '+244 921 652 665' }]
  }
};

export default function OndeEstamos() {
  const [country, setCountry] = useState('');
  const [province, setProvince] = useState('');
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = () => {
    if (country && province && locations[country] && locations[country][province]) {
      setResults(locations[country][province]);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="pt-24">
      <section className="bg-secondary text-white py-24">
        <div className="section-padding text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Onde Estamos</h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">Nossa sede está em Lubango, Huíla. Contamos com 25 filiais estabelecidas.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 -mt-20 relative z-10 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-500 uppercase">País</label>
              <select 
                value={country}
                onChange={(e) => { setCountry(e.target.value); setProvince(''); setResults([]); }}
                className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
              >
                <option value="">Selecione o País</option>
                {Object.keys(locations).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-500 uppercase">Província / Estado</label>
              <select 
                value={province}
                disabled={!country}
                onChange={(e) => { setProvince(e.target.value); setResults([]); }}
                className="w-full p-4 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
              >
                <option value="">Selecione a Província</option>
                {country && locations[country] && Object.keys(locations[country]).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          
          <button 
            onClick={handleSearch}
            disabled={!province}
            className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Search size={24} /> Buscar Templos
          </button>
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-6">
          <AnimatePresence mode="wait">
            {results.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 gap-6"
              >
                {results.map((loc, i) => (
                  <div key={i} className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold">{loc.name}</h3>
                        <p className="text-slate-500">{loc.address}</p>
                        <p className="text-primary font-medium">{loc.phone}</p>
                      </div>
                    </div>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`}
                      target="_blank"
                      className="bg-slate-100 hover:bg-primary hover:text-white px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2"
                    >
                      Ver no Mapa <ChevronRight size={18} />
                    </a>
                  </div>
                ))}
              </motion.div>
            ) : province && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-slate-400 py-12">
                Nenhum templo encontrado nesta localização.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
