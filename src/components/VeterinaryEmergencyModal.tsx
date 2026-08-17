import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Navigation, 
  PhoneCall, 
  Heart, 
  AlertTriangle, 
  Search, 
  Sparkles, 
  ShieldAlert, 
  Activity, 
  FileText, 
  CheckCircle2, 
  Stethoscope, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { Language } from '../types';

interface VeterinaryEmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface PetFirstAidGuide {
  id: string;
  title: string;
  category: 'toxic' | 'trauma' | 'cpr' | 'choking' | 'heatstroke';
  petType: 'dogs_cats' | 'dogs' | 'cats' | 'all';
  symptoms: string[];
  doSteps: string[];
  dontSteps: string[];
  criticalLevel: 'EMERGENCY' | 'URGENT' | 'MONITOR';
}

const PET_FIRST_AID_GUIDES: PetFirstAidGuide[] = [
  {
    id: 'toxic-foods',
    title: 'Intoxicación por Alimentos / Plantas (Chocolate, Uvas, Lirios)',
    category: 'toxic',
    petType: 'dogs_cats',
    symptoms: ['Vómitos repetidos', 'Babeo excesivo', 'Temblores o convulsiones', 'Letargo extremo o hiperactividad'],
    doSteps: [
      'Identifica la sustancia ingerida, la cantidad aproximada y la hora exacta.',
      'Si tienes el empaque o restos del tóxico o planta, guárdalo en una bolsa para llevárselo al veterinario.',
      'Llama de inmediato a la clínica veterinaria de urgencias más cercana para avisar que vas en camino.',
      'Mantén al animal en un lugar tranquilo, fresco y abrigado si tiene temblores.'
    ],
    dontSteps: [
      'NUNCA induzcas el vómito sin indicación explícita del veterinario (si tragó cáusticos, lejía o solventes, quemará el esófago de regreso).',
      'NUNCA administres leche, aceite ni carbón activado humano sin autorización médica veterinaria.',
      'NUNCA des paracetamol o ibuprofeno humano: son letales para perros y gatos.'
    ],
    criticalLevel: 'EMERGENCY'
  },
  {
    id: 'choking-heimlich',
    title: 'Atragantamiento y Asfixia (Maniobra de Heimlich Animal)',
    category: 'choking',
    petType: 'dogs_cats',
    symptoms: ['Pateo constante en la boca', 'Encías azuladas o pálidas', 'Sonidos de ahogo', 'Dificultad respiratoria súbita'],
    doSteps: [
      'Abre la boca del animal con cuidado: presiona los labios sobre los dientes para evitar que te muerda sin querer.',
      'Si ves el objeto visible en la garganta y es fácil de agarrar, extráelo con los dedos o pinzas (¡no empujes más adentro!).',
      'Perros medianos/grandes: Colócalos de pie o de lado. Pon tus manos entrelazadas en puño justo detrás de la última costilla (abdomen superior) y realiza 3 a 5 compresiones firmes hacia adelante y hacia arriba.',
      'Gatos y perros pequeños: Sujétalos en tu regazo apoyando su espalda contra tu pecho y comprime el abdomen con 2 o 3 dedos hacia arriba suave pero firmemente.',
      'Verifica la respiración tras expulsar el objeto.'
    ],
    dontSteps: [
      'No metas la mano a ciegas en la garganta si no ves el objeto.',
      'No apliques fuerza desmedida que pueda fracturar costillas o lastimar el hígado.'
    ],
    criticalLevel: 'EMERGENCY'
  },
  {
    id: 'heatstroke',
    title: 'Golpe de Calor (Hipertermia Severa)',
    category: 'heatstroke',
    petType: 'dogs_cats',
    symptoms: ['Jadeo excesivo y desesperado', 'Lengua roja oscura o azulada', 'Babeo espeso', 'Desorientación o colapso'],
    doSteps: [
      'Traslada inmediatamente al animal a una zona con sombra y ventilada.',
      'Aplica agua fresca (a temperatura ambiente) con paños húmedos en el cuello, axilas, ingles y almohadillas.',
      'Ventila con un abanico o aire acondicionado.',
      'Ofrécele agua fresca para beber pero en pequeñas cantidades (sin forzar).',
      'Traslada de inmediato al hospital veterinario (el golpe de calor causa edema cerebral y daño renal).'
    ],
    dontSteps: [
      'NUNCA uses agua helada o cubitos de hielo: produce vasoconstricción periférica y atrapa el calor mortal dentro de los órganos vitales.',
      'No sumerjas por completo al animal en agua fría.'
    ],
    criticalLevel: 'EMERGENCY'
  },
  {
    id: 'animal-cpr',
    title: 'Reanimación Cardiopulmonar Veterinaria (RCP Animal)',
    category: 'cpr',
    petType: 'dogs_cats',
    symptoms: ['Sin respiración', 'Sin pulso femoral (en la cara interna del muslo)', 'Pérdida total del conocimiento', 'Encías grisáceas'],
    doSteps: [
      'Coloca al animal acostado sobre su lado derecho en una superficie firme (el corazón queda hacia arriba).',
      'Extiende el cuello para abrir la vía aérea y revisa que la boca esté despejada.',
      'Compresiones: Coloca las palmas de las manos sobre la parte más ancha del pecho (detrás del codo delantero).',
      'Ritmo: 100 a 120 compresiones por minuto (al ritmo de la canción "Stayin Alive").',
      'Relación: 30 compresiones seguidas de 2 insuflaciones suaves en el hocico (cerrando su boca con tus manos y soplando por su nariz hasta que se eleve el pecho).',
      'Mantén el ciclo mientras te trasladas en vehículo al centro veterinario.'
    ],
    dontSteps: [
      'No soples con fuerza pulmonar humana excesiva en gatos o perros pequeños para no dañar sus alvéolos.',
      'No detengas las compresiones por más de 10 segundos.'
    ],
    criticalLevel: 'EMERGENCY'
  },
  {
    id: 'bleeding-wound',
    title: 'Hemorragias, Cortes y Mordeduras Graves',
    category: 'trauma',
    petType: 'all',
    symptoms: ['Sangrado activo continuo', 'Herida profunda', 'Dolor intenso'],
    doSteps: [
      'Precaución: Un animal herido con dolor puede morder por reflejo de supervivencia. Si es necesario, improvisa un bozal suave con una venda o cinta (nunca si tiene vómitos o dificultad respiratoria).',
      'Aplica presión directa continua con una gasa estéril o paño limpio durante 5-10 minutos sin retirar.',
      'Coloca un vendaje compresivo limpio sobre el apósito.',
      'Mantén al animal caliente y en reposo absoluto durante el traslado.'
    ],
    dontSteps: [
      'No apliques alcohol, agua oxigenada ni café sobre heridas abiertas profundas.',
      'No retires el primer paño si se empapa de sangre; coloca otro encima para preservar el coágulo.'
    ],
    criticalLevel: 'URGENT'
  }
];

const TOXIC_SUBSTANCES_DB = [
  { name: 'Chocolate / Cacao (Teobromina)', danger: 'MUY ALTO', species: 'Perros y Gatos', note: 'Afecta corazón y sistema nervioso. El chocolate negro es especialmente letal.' },
  { name: 'Lirios / Azucenas (Lilium)', danger: 'LETAL', species: 'Gatos', note: 'Incluso una pequeña cantidad de polen o agua del florero causa fallo renal agudo fulminante en gatos.' },
  { name: 'Uvas y Pasas', danger: 'MUY ALTO', species: 'Perros', note: 'Provoca insuficiencia renal aguda irreversible en cuestión de horas.' },
  { name: 'Xilitol (Edulcorante artificial / Chicles)', danger: 'LETAL', species: 'Perros', note: 'Causa hipoglucemia severa súbita y necrosis hepática.' },
  { name: 'Cebolla, Ajo y Puerro', danger: 'ALTO', species: 'Perros y Gatos', note: 'Destruye los glóbulos rojos provocando anemia hemolítica severa.' },
  { name: 'Paracetamol / Ibuprofeno', danger: 'LETAL', species: 'Gatos y Perros', note: 'Los gatos carecen de la enzima para metabolizar paracetamol; destruye su hígado y glóbulos rojos.' },
  { name: 'Rodenticidas (Veneno para ratas)', danger: 'LETAL', species: 'Todos', note: 'Anticoagulante. Provoca hemorragias internas sin sangrado visible inicial. Requiere vitamina K1 urgente.' },
];

export const VeterinaryEmergencyModal: React.FC<VeterinaryEmergencyModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGuide, setSelectedGuide] = useState<PetFirstAidGuide | null>(null);
  const [toxicSearch, setToxicSearch] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'guides' | 'vets' | 'toxicology'>('guides');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  if (!isOpen) return null;

  const handleLocateVets = () => {
    if (!navigator.geolocation) {
      alert('Geolocalización no disponible');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocating(false);
        const url = `https://www.google.com/maps/search/veterinaria+urgencias+24+horas/@${pos.coords.latitude},${pos.coords.longitude},14z`;
        window.open(url, '_blank', 'noopener,noreferrer');
      },
      () => {
        setLocating(false);
        window.open('https://www.google.com/maps/search/veterinaria+urgencias+24+horas', '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const filteredGuides = PET_FIRST_AID_GUIDES.filter((g) => {
    if (selectedCategory === 'all') return true;
    return g.category === selectedCategory;
  });

  const filteredToxics = TOXIC_SUBSTANCES_DB.filter((item) => {
    const q = toxicSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.species.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q)
    );
  });

  return (
    <div 
      id="veterinary-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="veterinary-modal-card"
        className="w-full max-w-2xl bg-white border border-teal-200 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-teal-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shadow-2xs">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wide">
                  Primeros Auxilios Veterinarios & Mascotas
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-black uppercase">
                  Perros, Gatos & Fauna
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Protocolos de estabilización animal, RCP, toxicología y localizador de clínicas 24h
              </p>
            </div>
          </div>
          <button
            id="close-veterinary-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tabs */}
        <div className="flex gap-2 p-1 bg-slate-100/80 rounded-2xl flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveSubTab('guides')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeSubTab === 'guides' ? 'bg-white text-teal-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-teal-600" />
            <span>Guías de Rescate Animal</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('toxicology')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeSubTab === 'toxicology' ? 'bg-white text-teal-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Tóxicos & Venenos</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('vets')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeSubTab === 'vets' ? 'bg-white text-teal-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-rose-600" />
            <span>Veterinarias 24 Horas</span>
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {activeSubTab === 'vets' && (
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-teal-500/10 border border-teal-200 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-teal-900">
                  <MapPin className="w-5 h-5 text-teal-600" />
                  <h3 className="text-sm font-black uppercase">Localizador de Urgencias Veterinarias 24 Horas</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Encuentra hospitales veterinarios abiertos, clínicas con servicio nocturno y bancos de sangre animal más cercanos a tu ubicación en tiempo real.
                </p>

                <button
                  type="button"
                  onClick={handleLocateVets}
                  disabled={locating}
                  className="w-full py-3 bg-teal-700 hover:bg-teal-800 active:scale-98 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Navigation className="w-4 h-4 animate-spin-slow" />
                  <span>{locating ? 'Localizando con GPS...' : 'Buscar Veterinarias 24 Horas Más Cercanas (Google Maps)'}</span>
                </button>
              </div>

              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-950 space-y-1.5">
                <h4 className="font-bold flex items-center gap-1.5 text-amber-900">
                  <Info className="w-4 h-4" />
                  <span>Consejo vital antes de salir hacia la veterinaria:</span>
                </h4>
                <p className="leading-relaxed">
                  Llama por teléfono a la clínica mientras vas en camino para que el equipo médico tenga preparado el quirófano, oxígeno o suero antes de que llegues con el animal.
                </p>
              </div>
            </div>
          )}

          {activeSubTab === 'toxicology' && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar sustancia tóxica (ej: chocolate, lirio, xilitol, veneno)..."
                  value={toxicSearch}
                  onChange={(e) => setToxicSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                {filteredToxics.map((item, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200 hover:border-teal-300 rounded-2xl space-y-1.5 transition-colors">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-slate-900">{item.name}</h4>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                        item.danger === 'LETAL' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'
                      }`}>
                        {item.danger}
                      </span>
                    </div>
                    <p className="text-[11px] text-teal-800 font-bold">Afecta a: {item.species}</p>
                    <p className="text-xs text-slate-600 leading-tight">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'guides' && (
            <div className="space-y-4">
              {selectedGuide ? (
                /* Detalle de la Guía */
                <div className="space-y-4 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(null)}
                    className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    ← Volver al listado de guías animales
                  </button>

                  <div className="p-4 bg-teal-50/70 border border-teal-200 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-teal-200 text-teal-900">
                        {selectedGuide.criticalLevel}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        Aplica a: {selectedGuide.petType === 'dogs_cats' ? 'Perros y Gatos' : selectedGuide.petType === 'dogs' ? 'Perros' : selectedGuide.petType === 'cats' ? 'Gatos' : 'Todos'}
                      </span>
                    </div>
                    <h3 className="text-sm font-black text-slate-900">{selectedGuide.title}</h3>
                  </div>

                  {/* Síntomas */}
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
                    <h4 className="text-xs font-black uppercase text-slate-700">Signos de Alarma & Síntomas:</h4>
                    <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                      {selectedGuide.symptoms.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Qué Hacer */}
                  <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                    <h4 className="text-xs font-black uppercase text-emerald-950 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Qué SÍ debes hacer (Paso a Paso):</span>
                    </h4>
                    <ol className="text-xs text-slate-800 space-y-2">
                      {selectedGuide.doSteps.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-bold text-emerald-800 flex-shrink-0">{i + 1}.</span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Qué NO Hacer */}
                  <div className="p-4 bg-red-50/70 border border-red-200 rounded-2xl space-y-2">
                    <h4 className="text-xs font-black uppercase text-red-950 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span>Lo que NUNCA debes hacer (Errores Fatales):</span>
                    </h4>
                    <ul className="text-xs text-slate-800 space-y-1.5 list-disc list-inside">
                      {selectedGuide.dontSteps.map((step, i) => (
                        <li key={i} className="leading-relaxed font-medium">{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                /* Listado de Guías */
                <div className="space-y-3">
                  {/* Category Filter Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'cpr', label: '❤️ RCP Animal' },
                      { id: 'choking', label: '🫁 Atragantamiento' },
                      { id: 'toxic', label: '🧪 Intoxicaciones' },
                      { id: 'heatstroke', label: '☀️ Golpe de Calor' },
                      { id: 'trauma', label: '🩹 Cortes y Sangrado' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedCategory === cat.id
                            ? 'bg-teal-800 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {filteredGuides.map((guide) => (
                      <div
                        key={guide.id}
                        onClick={() => setSelectedGuide(guide)}
                        className="p-3.5 bg-white border border-slate-200 hover:border-teal-400 hover:shadow-sm rounded-2xl transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div className="space-y-1 pr-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-teal-100 text-teal-800">
                              {guide.category.toUpperCase()}
                            </span>
                            <span className="text-[11px] text-slate-400 font-bold">
                              {guide.petType === 'dogs_cats' ? 'Perros y Gatos' : 'Mascotas'}
                            </span>
                          </div>
                          <h4 className="text-xs font-black text-slate-900 group-hover:text-teal-900">
                            {guide.title}
                          </h4>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 flex-shrink-0 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-shrink-0">
          <p className="text-[10.5px] text-slate-500 font-medium">
            🐾 La atención de primeros auxilios no sustituye el diagnóstico y tratamiento veterinario profesional.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
