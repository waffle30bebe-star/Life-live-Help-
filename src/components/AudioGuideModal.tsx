import React, { useState, useEffect } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Play, 
  Square, 
  Activity, 
  Heart, 
  Flame, 
  Droplet, 
  ShieldAlert, 
  Zap, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { Language } from '../types';

interface AudioGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialScenario?: 'cpr' | 'hemorrhage' | 'choking' | 'burns' | 'snakebite';
}

export const AudioGuideModal: React.FC<AudioGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialScenario = 'cpr',
}) => {
  const [selectedScenario, setSelectedScenario] = useState<'cpr' | 'hemorrhage' | 'choking' | 'burns' | 'snakebite'>(initialScenario);
  
  // CPR Metronome State
  const [isMetronomePlaying, setIsMetronomePlaying] = useState(false);
  const [compressionsCount, setCompressionsCount] = useState(0);
  const [cyclesCount, setCyclesCount] = useState(1);
  const [cprBpm, setCprBpm] = useState<number>(110);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Audio synthesis & AudioContext
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    let audioCtx: AudioContext | null = null;

    if (isMetronomePlaying) {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtx = new AudioContextClass();
      } catch {
        // audio context not available
      }

      const intervalMs = (60 / cprBpm) * 1000;

      timer = setInterval(() => {
        setCompressionsCount((prev) => {
          const next = prev + 1;
          if (next >= 30) {
            // cycle finished
            setCyclesCount((c) => c + 1);
            return 0;
          }
          return next;
        });

        // Beep sound
        if (audioCtx && audioCtx.state === 'running') {
          try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
          } catch {
            // ignore
          }
        }
      }, intervalMs);
    } else {
      setCompressionsCount(0);
    }

    return () => {
      if (timer) clearInterval(timer);
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close();
      }
    };
  }, [isMetronomePlaying, cprBpm]);

  // Voice synthesis
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'es' ? 'es-MX' : 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  if (!isOpen) return null;

  const scenariosData = {
    cpr: {
      title: 'RCP / Paro Cardiorrespiratorio Adulto',
      icon: Heart,
      color: 'red',
      script: 'Paso uno: Verifique si la persona responde y respira. Si no respira, llame inmediatamente al 911 o pida que traigan un Desfibrilador. Paso dos: Coloque el talón de su mano en el centro exacto del pecho y la otra mano encima entrelazada. Paso tres: Presione fuerte y rápido a un ritmo de 100 a 120 compresiones por minuto. Hunda el pecho al menos 5 centímetros y permita que regrese por completo. Siga el ritmo del metrónomo sonoro.',
      steps: [
        '1. Compruebe inconsciencia y ausencia de respiración normal.',
        '2. Llame al 911 o grite por un Desfibrilador Externo (DEA).',
        '3. Talón de la mano en el centro del esternón con brazos rectos.',
        '4. Comprima fuerte y rápido (5 cm de profundidad) al ritmo de 110 lpm.',
        '5. 30 compresiones seguidas de 2 ventilaciones (o solo compresiones continuas).',
      ],
    },
    hemorrhage: {
      title: 'Control de Hemorragia Severa',
      icon: Droplet,
      color: 'red',
      script: 'Paso uno: Protéjase con guantes si están disponibles. Paso dos: Aplique presión directa firme e ininterrumpida sobre la herida con una gasa o tela limpia. Paso tres: Mantenga la presión sin levantar el apósito por al menos 5 a 10 minutos continuos. Si la sangre traspasa la gasa, coloque otra encima sin retirar la primera. Si es una hemorragia arterial extrema en un brazo o pierna y no cede, considere un torniquete profesional.',
      steps: [
        '1. Presión directa ininterrumpida con gasa o tela estéril.',
        '2. NO retire las gasas empapadas; añada más capas encima.',
        '3. Fije con un vendaje compresivo firme.',
        '4. Mantenga a la víctima acostada y abrigada (prevenga el shock).',
      ],
    },
    choking: {
      title: 'Atragantamiento / Maniobra de Heimlich',
      icon: Zap,
      color: 'amber',
      script: 'Paso uno: Pregunte: ¿Se está asfixiando? Si no puede hablar ni toser, actúe de inmediato. Paso dos: Colóquese detrás de la persona. Incline su tronco ligeramente hacia adelante. Paso tres: Coloque su puño cerrado cuatro dedos arriba del ombligo y cubra el puño con su otra mano. Paso cuatro: Realice compresiones rápidas hacia adentro y hacia arriba como una letra Jota hasta expulsar el objeto.',
      steps: [
        '1. Si tose con fuerza, anímela a seguir tosiendo.',
        '2. Si no emite sonido ni respira: colóquese detrás de la víctima.',
        '3. Puño arriba del ombligo, cubierto con la otra mano.',
        '4. Compresiones rápidas hacia adentro y hacia arriba en forma de "J".',
        '5. En embarazadas o personas con obesidad extrema: compresiones en el centro del pecho.',
      ],
    },
    burns: {
      title: 'Quemaduras Térmicas o Químicas',
      icon: Flame,
      color: 'orange',
      script: 'Paso uno: Aleje a la persona de la fuente de calor. Paso dos: Enfríe la quemadura inmediatamente bajo un chorro suave de agua corriente fresca durante 15 a 20 minutos. Paso tres: Prohibido aplicar hielo directo, pasta de dientes, mantequilla o aceites. Paso cuatro: No rompa las ampollas. Cubra suavemente con una gasa estéril o paño limpio y seco.',
      steps: [
        '1. Agua corriente del grifo durante 15 a 20 minutos continuos.',
        '2. NUNCA aplique hielo, cremas, aceites ni pasta dental.',
        '3. No reviente las ampollas bajo ninguna circunstancia.',
        '4. Cubra holgadamente con gasa estéril humedecida.',
      ],
    },
    snakebite: {
      title: 'Mordedura de Serpiente o Fauna Venenosa',
      icon: ShieldAlert,
      color: 'emerald',
      script: 'Paso uno: Aléjese de la serpiente a una distancia segura. Paso dos: Mantenga a la persona en reposo absoluto y en calma para retrasar la difusión del veneno. Paso tres: Inmovilice la extremidad como si fuera una fractura, manteniéndola al nivel del corazón. Paso cuatro: Prohibido hacer cortes, succionar veneno, quemar o aplicar torniquetes. Traslade de inmediato a un hospital con banco de antiveneno.',
      steps: [
        '1. Reposo absoluto del paciente e inmovilización de la extremidad.',
        '2. Retire anillos, pulseras o calzado ajustado antes de que haya hinchazón.',
        '3. Lave suavemente con agua y jabón; mantenga la zona limpia.',
        '4. PROHIBIDO torniquetes, cortes, hielo o succión con la boca.',
        '5. Traslado urgente al hospital más cercano con antídotos.',
      ],
    },
  };

  const current = scenariosData[selectedScenario];

  return (
    <div 
      id="audio-guide-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="audio-guide-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shadow-2xs">
              <Volume2 className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Guía de Audio Manos Libres & Metrónomo
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Instrucciones habladas en voz alta y ritmo acústico para actuar sin mirar la pantalla
              </p>
            </div>
          </div>
          <button
            id="close-audio-guide-btn"
            onClick={() => {
              stopSpeaking();
              setIsMetronomePlaying(false);
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scenario Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 flex-shrink-0">
          {(Object.keys(scenariosData) as Array<keyof typeof scenariosData>).map((key) => {
            const sc = scenariosData[key];
            const Icon = sc.icon;
            const isSelected = selectedScenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSelectedScenario(key);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{sc.title.split('/')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Scenario Card */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Audio TTS Trigger Banner */}
          <div className="p-4 bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100/50 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
            <div className="space-y-1">
              <span className="text-[10.5px] font-black uppercase text-emerald-900 tracking-wider">
                ASISTENTE DE VOZ MANOS LIBRES
              </span>
              <h3 className="text-sm font-black text-slate-900">
                {current.title}
              </h3>
              <p className="text-xs text-slate-600 font-medium">
                Escucha el protocolo paso a paso mientras atiendes al paciente.
              </p>
            </div>

            <button
              type="button"
              onClick={() => speakText(current.script)}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 shadow-2xs transition-all cursor-pointer whitespace-nowrap ${
                isSpeaking
                  ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Pausar Voz</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Escuchar en Voz Alta</span>
                </>
              )}
            </button>
          </div>

          {/* CPR METRONOME MODULE (Shown exclusively or prominently on CPR) */}
          {selectedScenario === 'cpr' && (
            <div className="p-4 bg-red-50/80 border-2 border-red-300 rounded-3xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isMetronomePlaying ? 'bg-red-600 animate-ping' : 'bg-slate-300'}`} />
                  <span className="text-xs font-black uppercase tracking-wider text-red-950">
                    METRÓNOMO ACÚSTICO DE RCP (100-120 LPM)
                  </span>
                </div>
                <span className="px-2 py-0.5 bg-red-200 text-red-900 rounded-md text-[10px] font-black">
                  Guía AHA / ERC
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="p-2 bg-white rounded-xl border border-red-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">COMPRESIÓN</span>
                  <span className="text-xl font-black text-red-600 font-mono">
                    {compressionsCount} <span className="text-xs text-slate-400">/ 30</span>
                  </span>
                </div>

                <div className="p-2 bg-white rounded-xl border border-red-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">CICLO RCP</span>
                  <span className="text-xl font-black text-slate-800 font-mono">
                    #{cyclesCount}
                  </span>
                </div>

                <div className="p-2 bg-white rounded-xl border border-red-200 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold block">RITMO SELECCIONADO</span>
                  <span className="text-xl font-black text-slate-800 font-mono">
                    {cprBpm} <span className="text-xs text-slate-400">BPM</span>
                  </span>
                </div>

                <div className="p-1 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setIsMetronomePlaying(!isMetronomePlaying)}
                    className={`w-full h-full py-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer ${
                      isMetronomePlaying
                        ? 'bg-slate-900 text-white hover:bg-black'
                        : 'bg-red-600 hover:bg-red-700 text-white'
                    }`}
                  >
                    {isMetronomePlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5" />
                        <span>Detener</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Iniciar Ritmo</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-red-900 bg-red-100/70 p-2 rounded-xl">
                <span>Ritmo regulatorio:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCprBpm(100)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${cprBpm === 100 ? 'bg-red-600 text-white' : 'bg-white text-red-800'}`}
                  >
                    100 BPM
                  </button>
                  <button
                    type="button"
                    onClick={() => setCprBpm(110)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${cprBpm === 110 ? 'bg-red-600 text-white' : 'bg-white text-red-800'}`}
                  >
                    110 BPM (Recomendado)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCprBpm(120)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${cprBpm === 120 ? 'bg-red-600 text-white' : 'bg-white text-red-800'}`}
                  >
                    120 BPM
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Action Steps Checklist */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
              Pasos del Protocolo de Acción:
            </h4>
            <div className="space-y-1.5">
              {current.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold shadow-2xs flex items-start gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-black flex-shrink-0">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-snug">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-slate-500 font-medium">
            💡 Enciende el altavoz al máximo volumen para escuchar con claridad.
          </span>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setIsMetronomePlaying(false);
              onClose();
            }}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
