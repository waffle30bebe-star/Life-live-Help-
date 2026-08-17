import React, { useState } from 'react';
import { 
  X, 
  HeartHandshake, 
  Flame, 
  Droplet, 
  Wind, 
  Activity, 
  Bone, 
  AlertOctagon, 
  Check, 
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface FirstAidQuickRefProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface GuideItem {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  priority: 'EMERGENCY' | 'URGENT' | 'STANDARD';
  steps: string[];
  donts: string[];
}

export const FirstAidQuickRef: React.FC<FirstAidQuickRefProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const [activeGuideId, setActiveGuideId] = useState<string | null>('bleeding');

  if (!isOpen) return null;

  const guides: GuideItem[] = [
    {
      id: 'bleeding',
      icon: Droplet,
      title: 'Hemorragias y Sangrado Activo',
      subtitle: 'Control rápido del sangrado para evitar shock hipovolémico.',
      priority: 'EMERGENCY',
      steps: [
        'Aplica PRESIÓN DIRECTA y firme sobre la herida con una gasa estéril o paño limpio.',
        'Mantén la presión continua sin levantar el apósito durante al menos 10-15 minutos.',
        'Si la sangre empapa el apósito, coloca otro encima sin retirar el primero.',
        'Eleva la extremidad por encima del corazón si no hay fractura evidente.',
        'Si el sangrado es arterial masivo en una extremidad (a chorro) y no cede, aplica torniquete comercial 5 cm arriba de la herida y anota la hora exacta.',
      ],
      donts: [
        'NO retires objetos incrustados profundamente (estabilízalos con vendajes alrededor).',
        'NO aflojes la presión para "mirar si ya dejó de sangrar".',
      ],
    },
    {
      id: 'burns',
      icon: Flame,
      title: 'Quemaduras Térmicas y Químicas',
      subtitle: 'Enfriamiento y protección del tejido lesionado.',
      priority: 'URGENT',
      steps: [
        'Enfría inmediatamente con AGUA CORRIENTE TEMPLADA O FRESCA (15-20°C) durante 15 a 20 minutos continuos.',
        'Retira suavemente anillos, relojes y ropa no pegada a la piel antes de que aparezca edema.',
        'Cubre la quemadura con film transparente (papel film de cocina limpio) o gasa estéril humedecida sin comprimir.',
        'Mantén a la persona abrigada para evitar hipotermia.',
      ],
      donts: [
        'NUNCA apliques hielo directo (causa congelación y profundiza la quemadura).',
        'NUNCA apliques pasta de dientes, mantequilla, aceites ni café.',
        'NUNCA revientes las ampollas (protegen contra infecciones bacterianas).',
      ],
    },
    {
      id: 'choking',
      icon: Wind,
      title: 'Atragantamiento (Maniobra de Heimlich)',
      subtitle: 'Desobstrucción de vía aérea en adultos y niños conscientes.',
      priority: 'EMERGENCY',
      steps: [
        'Pregunta: "¿Te estás ahogando?". Si la persona puede toser con fuerza, anímala a seguir tosiendo.',
        'Si NO puede hablar, respirar o toser y se lleva las manos al cuello: colócate detrás.',
        'Pasa tus brazos alrededor de su cintura.',
        'Haz un puño con una mano y colócalo entre el ombligo y el esternón.',
        'Cubre el puño con la otra mano y presiona con FUERZA HACIA ADENTRO Y HACIA ARRIBA en forma de "J".',
        'Repite 5 compresiones y alterna con 5 golpes interescapulares firmes hasta expulsar el objeto.',
      ],
      donts: [
        'NO intentes meter los dedos a ciegas en la boca (puedes empujar el objeto más adentro).',
        'Si la persona pierde el conocimiento, colócala en el suelo e inicia RCP inmediatamente.',
      ],
    },
    {
      id: 'cpr',
      icon: Activity,
      title: 'Reanimación Cardiopulmonar (RCP Adultos)',
      subtitle: 'Compresiones torácicas inmediatas mientras llega la ambulancia.',
      priority: 'EMERGENCY',
      steps: [
        'Verifica seguridad de la escena. Toca los hombros y habla fuerte: "¿Se encuentra bien?".',
        'Si no responde y NO respira normalmente: LLAMA AL 911/112 e indica que necesitas un DEA.',
        'Coloca el talón de una mano en el centro del pecho (mitad inferior del esternón) y la otra mano encima entrelazando los dedos.',
        'Comprime fuerte y rápido: a un ritmo de 100 a 120 compresiones por minuto (ritmo de "Stayin\' Alive") con una profundidad de 5 cm.',
        'Permite que el pecho regrese por completo después de cada compresión sin despegar las manos.',
        'Continúa sin interrupciones hasta que llegue ayuda médica o la persona respire.',
      ],
      donts: [
        'NO interrumpas las compresiones por más de 10 segundos.',
        'NO flexiones los codos; mantén los brazos rectos usando el peso de tu torso.',
      ],
    },
    {
      id: 'fractures',
      icon: Bone,
      title: 'Fracturas, Esguinces y Traumatismos',
      subtitle: 'Inmovilización y prevención de daño neuromuscular.',
      priority: 'URGENT',
      steps: [
        'Inmoviliza la zona en la posición exacta en que la encontraste.',
        'Usa una férula acolchada (revistas, cartón o madera) fijándola por arriba y por abajo de la articulación lesionada.',
        'Aplica frío local envuelto en una toalla (15 min) para reducir dolor y edema.',
        'Verifica pulso y sensibilidad en los dedos distales.',
      ],
      donts: [
        'NO intentes "enderezar" o reacomodar un hueso roto o dislocado.',
        'NO des de comer ni beber por si requiere cirugía urgente con anestesia.',
      ],
    },
  ];

  return (
    <div 
      id="first-aid-quick-ref-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-4 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                {t.firstAidTitle}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {t.firstAidSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Guides Accordion List */}
        <div className="flex-1 overflow-y-auto space-y-3 py-3.5 pr-1">
          {guides.map((item) => {
            const Icon = item.icon;
            const isExpanded = activeGuideId === item.id;
            const isEmergency = item.priority === 'EMERGENCY';

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all ${
                  isExpanded
                    ? 'bg-emerald-50/30 border-emerald-300 shadow-sm'
                    : 'bg-white border-slate-200/90 hover:border-emerald-200 shadow-2xs'
                }`}
              >
                <div
                  onClick={() => setActiveGuideId(isExpanded ? null : item.id)}
                  className="p-3.5 flex items-center justify-between cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isEmergency
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xs sm:text-sm font-black text-slate-900">
                          {item.title}
                        </h3>
                        {isEmergency && (
                          <span className="text-[9.5px] bg-red-100 text-red-800 border border-red-200 font-black px-2 py-0.5 rounded-full uppercase">
                            SOS Vital
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] text-slate-500 font-medium">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </div>

                {isExpanded && (
                  <div className="p-4 pt-0 border-t border-emerald-100 space-y-3 mt-1 text-xs">
                    {/* Steps Checklist */}
                    <div className="space-y-2">
                      <span className="font-black text-[11px] text-emerald-900 uppercase tracking-wider block">
                        Pasos de Acción Inmediata:
                      </span>
                      {item.steps.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-slate-700 text-xs font-medium">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 border border-emerald-200">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </div>
                      ))}
                    </div>

                    {/* DONTs Alert Box */}
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-1 text-red-950">
                      <span className="font-bold text-[11px] text-red-800 uppercase tracking-wider block">
                        Lo que NUNCA debes hacer:
                      </span>
                      <ul className="list-disc list-inside text-[11px] space-y-0.5 font-medium text-red-900">
                        {item.donts.map((dont, idx) => (
                          <li key={idx}>{dont}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
