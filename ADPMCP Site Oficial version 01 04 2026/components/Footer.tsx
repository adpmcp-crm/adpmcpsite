import Link from 'next/link';
import { Facebook, Instagram, Youtube, Music2, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* About */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image 
                src="https://i.postimg.cc/mtPQFRJb/ADPMCP_LOGOSITE_QUADRADO_FAVICON.png" 
                alt="ADPMCP Logo" 
                fill 
                className="object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight">ADPMCP</span>
              <span className="text-[10px] uppercase tracking-widest font-medium text-white/60">Comunhão e Plenitude</span>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Assembleia de Deus Pentecostal Ministério Comunhão e Plenitude. Nossa sede está em Lubango, Huíla, com expansão para diversas províncias.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/adpmcomunhaoeplenitude" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook size={16} />
            </a>
            <a href="https://www.instagram.com/adpmcomunhaoeplenitude/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram size={16} />
            </a>
            <a href="https://www.youtube.com/channel/UCLqIahcNeRF7nmZrwcolR-w/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Youtube size={16} />
            </a>
            <a href="https://www.tiktok.com/@tvplenitue_mcp" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Music2 size={16} />
            </a>
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-display font-bold text-lg mb-6">Menu</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><Link href="/quem-somos" className="hover:text-white transition-colors">Quem Somos</Link></li>
            <li><Link href="/nossa-missao" className="hover:text-white transition-colors">Nossa Missão</Link></li>
            <li><Link href="/onde-estamos" className="hover:text-white transition-colors">Onde Estamos</Link></li>
            <li><Link href="/ofertas" className="hover:text-white transition-colors">Ofertas</Link></li>
            <li><Link href="/departamentos" className="hover:text-white transition-colors">Departamentos</Link></li>
            <li><Link href="/nova-vida" className="hover:text-white transition-colors">Nova Vida</Link></li>
          </ul>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="font-display font-bold text-lg mb-6">Contactos</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-secondary shrink-0" />
              <span>934 992 323</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="text-secondary shrink-0" />
              <span>contato@adpmcp.org</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-secondary shrink-0" />
              <a 
                href="https://www.google.com/maps/place/Assembleia+de+Deus+Pentecostal+Minist%C3%A9rio+Comunh%C3%A3o+e+Plenitude/@-14.9256016,13.4586128,17z/data=!3m1!4b1!4m6!3m5!1s0x1ba34b001dda886b:0xb119bd10299c669f!8m2!3d-14.9256016!4d13.4611877!16s%2Fg%2F11vr_1zr77?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                className="hover:text-white transition-colors"
              >
                Bairro Casa Verde, por detrás do Condomínio Mapunda Residence, Lubango
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-display font-bold text-lg mb-6">Horário de Funcionamento</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-start gap-3">
              <Clock size={18} className="text-secondary shrink-0" />
              <div>
                <p className="font-medium text-white">Secretaria</p>
                <p>Ter - Sex: 08:00 - 18:30</p>
                <p>Sábado: 06:00 - 14:00</p>
                <p>Domingo: 06:30 - 14:00</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="text-secondary shrink-0" />
              <div>
                <p className="font-medium text-white">Cultos</p>
                <p>Ter, Qui, Sex: 16:00</p>
                <p>Quarta: 09:00 | Sábado: 06:00</p>
                <p>Domingo: 07:00 | 09:30 | 10:30</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <p>© 2026 ADPMCP - Assembleia de Deus Pentecostal Ministério Comunhão e Plenitude. Todos os direitos reservados.</p>
        <p>Desenvolvido com fé e tecnologia.</p>
      </div>
    </footer>
  );
}
