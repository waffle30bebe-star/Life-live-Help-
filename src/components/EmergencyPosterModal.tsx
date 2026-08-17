import React, { useState, useEffect } from 'react';
import { 
  X, 
  QrCode, 
  Download, 
  Share2, 
  Printer, 
  FileCheck, 
  Sparkles, 
  Smartphone, 
  ShieldAlert, 
  Home, 
  Trees, 
  School,
  Car
} from 'lucide-react';
import { Language } from '../types';

interface EmergencyPosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const EmergencyPosterModal: React.FC<EmergencyPosterModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<'HOME' | 'CAMPING' | 'SCHOOL' | 'VEHICLE'>('HOME');
  const currentUrl = typeof window !== 'undefined' ? window.location.origin : 'https://life-live-help.app';

  // QR Code generator URL using public API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}&color=065f46`;

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const templates = {
    HOME: {
      title: 'Afiche de Emergencia Familiar / Hogar',
      icon: Home,
      subtitle: 'Colocar visible en refrigerador o botiquín del hogar',
      bullets: [
        '1. Escaneo rápido de picaduras de araña violinista o alacrán.',
        '2. Números directos al 911 y Centro Toxicológico Nacional.',
        '3. Ficha Médica ICE de los integrantes de la familia.',
      ],
    },
    CAMPING: {
      title: 'Ficha de Rescate para Senderismo / Montaña',
      icon: Trees,
      subtitle: 'Para mochilas de viaje, guías de montaña y campamentos',
      bullets: [
        '1. Protocolos sin conexión para mordeduras de víbora de cascabel y coralillo.',
        '2. Coordenadas GPS en 1 clic para brigadas de rescate.',
        '3. Prohibición tajante de torniquetes e incisiones dañinas.',
      ],
    },
    SCHOOL: {
      title: 'Cartel Escolar de Primeros Auxilios',
      icon: School,
      subtitle: 'Para enfermerías, salones de clase y patios escolares',
      bullets: [
        '1. Protocolo de Atragantamiento (Maniobra de Heimlich pediátrica).',
        '2. Picaduras de abejas / avispa y manejo de reacciones alérgicas.',
        '3. Guía de audio asistida y metrónomo para docentes.',
      ],
    },
    VEHICLE: {
      title: 'Tarjeta de Guantera para Autos y Viajes',
      icon: Car,
      subtitle: 'Para transportistas, viajes de carretera y kits de auto',
      bullets: [
        '1. Localizador de hospitales de urgencias 24h más cercanos.',
        '2. Control de hemorragias y mantas térmicas en accidentes viales.',
        '3. Llamada SOS internacional instantánea.',
      ],
    },
  };

  const current = templates[selectedTemplate];
  const TemplateIcon = current.icon;

  return (
    <div 
      id="emergency-poster-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in print:p-0 print:bg-white"
    >
      <div 
        id="emergency-poster-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4 print:border-none print:shadow-none print:max-h-full print:p-0"
      >
        {/* Header - Screen only */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 shadow-2xs">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Carteles & Códigos QR de Emergencia Imprimibles
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Genera pósteres descargables para colocar en hogares, escuelas, cabañas y autos
              </p>
            </div>
          </div>
          <button
            id="close-poster-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Template selector pills - Screen only */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 flex-shrink-0 print:hidden">
          {(Object.keys(templates) as Array<keyof typeof templates>).map((key) => {
            const t = templates[key];
            const Icon = t.icon;
            const isSelected = selectedTemplate === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedTemplate(key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{key === 'HOME' ? 'Hogar' : key === 'CAMPING' ? 'Senderismo' : key === 'SCHOOL' ? 'Escuela' : 'Vehículo'}</span>
              </button>
            );
          })}
        </div>

        {/* Printable Poster Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-emerald-50/40 border-2 border-dashed border-emerald-300 rounded-3xl space-y-4 print:border-solid print:border-emerald-600 print:bg-white">
          <div className="text-center space-y-1">
            <span className="px-3 py-1 bg-emerald-700 text-white text-[11px] font-black uppercase rounded-full tracking-widest inline-block shadow-2xs">
              PUESTO DE PRIMEROS AUXILIOS DIGITAL • ESCANEO DE RESCATE
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 pt-1">
              {current.title}
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              {current.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
            {/* QR Box */}
            <div className="p-3 bg-white border-2 border-emerald-600 rounded-2xl shadow-md text-center flex flex-col items-center">
              <img
                src={qrCodeUrl}
                alt="QR Code de Emergencia"
                className="w-40 h-40 sm:w-44 sm:h-44 object-contain rounded-lg"
              />
              <span className="text-[10px] font-black text-emerald-900 uppercase mt-2">
                Escanea con la cámara del celular
              </span>
            </div>

            {/* Poster Info Highlights */}
            <div className="space-y-2.5 max-w-xs text-left">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wide block">
                Acceso Inmediato en este Punto:
              </span>
              {current.bullets.map((bullet, idx) => (
                <div key={idx} className="text-xs font-bold text-slate-700 flex items-start gap-1.5 leading-snug">
                  <span className="text-emerald-700 font-black">✓</span>
                  <span>{bullet}</span>
                </div>
              ))}

              <div className="p-2.5 bg-red-100/80 border border-red-300 rounded-xl text-[11px] text-red-950 font-bold mt-2">
                🚨 En emergencias críticas con asfixia o inconsciencia, active el 911 de inmediato.
              </div>
            </div>
          </div>

          <div className="text-center pt-2 border-t border-emerald-200">
            <span className="text-[11px] text-slate-500 font-semibold">
              Life Live Help • Inteligencia Clínica Comunitaria y Primeros Auxilios Basados en Evidencia (OMS/AHA)
            </span>
          </div>
        </div>

        {/* Footer actions - Screen only */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0 print:hidden">
          <span className="text-[11px] text-slate-500 font-medium">
            Imprime este cartel en papel o cartulina para colocarlo en lugares visibles.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Cartel</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
