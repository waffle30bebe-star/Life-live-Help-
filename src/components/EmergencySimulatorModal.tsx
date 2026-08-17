import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Award, 
  Heart, 
  Activity, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  Stethoscope,
  Volume2
} from 'lucide-react';
import { Language } from '../types';

interface EmergencySimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface ScenarioStep {
  stepId: number;
  narrative: string;
  patientVitals: {
    heartRate: number;
    spo2: number;
    consciousness: 'Alerta' | 'Responde a Voz' | 'Responde a Dolor' | 'Inconsciente';
    breathing: 'Normal' | 'Gasping/Agónico' | 'Disneico' | 'Apnea';
  };
  question: string;
  timeLimitSec: number;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
    vitalImpact: number; // change to patient vitality (positive or negative)
  }[];
}

interface SimulationCase {
  id: string;
  title: string;
  category: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  patientDesc: string;
  steps: ScenarioStep[];
}

const CASES: SimulationCase[] = [
  {
    id: 'cpr_adult',
    title: 'Paro Cardiorrespiratorio en Lugar Público',
    category: 'Soporte Vital Básico (BLS / AHA)',
    difficulty: 'Intermedio',
    patientDesc: 'Hombre de 54 años colapsa repentinamente en un centro comercial. Queda tendido en el suelo sin moverse.',
    steps: [
      {
        stepId: 1,
        narrative: 'Te aproximas a la víctima. La escena es segura (sin cables ni tráfico). La persona no reacciona.',
        patientVitals: {
          heartRate: 0,
          spo2: 0,
          consciousness: 'Inconsciente',
          breathing: 'Apnea',
        },
        question: '¿Cuál es tu primera acción clínica inmediata según el algoritmo AHA?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'Verificar consciencia golpeando hombros con firmeza, abrir vía aérea y comprobar respiración en <10 seg.',
            isCorrect: true,
            feedback: '¡Excelente! Evaluar respuesta y respiración en menos de 10 segundos es el primer paso antes de pedir ayuda.',
            vitalImpact: 0,
          },
          {
            id: 'b',
            text: 'Darle respiración de boca a boca directamente sin evaluar pulso.',
            isCorrect: false,
            feedback: 'Incorrecto. No se inicia ventilación sin confirmar el paro ni pedir ayuda previa.',
            vitalImpact: -20,
          },
          {
            id: 'c',
            text: 'Levantarle los pies y esperar a que recupere el conocimiento.',
            isCorrect: false,
            feedback: 'Peligroso. En paro cardíaco real, la falta de compresiones causa daño cerebral irreversible en 3-5 minutos.',
            vitalImpact: -40,
          }
        ]
      },
      {
        stepId: 2,
        narrative: 'No responde y no respira (o tiene jadeos agónicos "gasping"). Pides a un testigo: "¡Tú, llama al 911 y busca un DEA!"',
        patientVitals: {
          heartRate: 0,
          spo2: 0,
          consciousness: 'Inconsciente',
          breathing: 'Gasping/Agónico',
        },
        question: '¿Cómo inicias las compresiones torácicas inmediatamente?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'En el centro del tórax (mitad inferior del esternón) a 100-120 cpm y 5-6 cm de profundidad.',
            isCorrect: true,
            feedback: '¡Perfecto! Las compresiones continuas de alta calidad mantienen la perfusión miocárdica y cerebral.',
            vitalImpact: +25,
          },
          {
            id: 'b',
            text: 'Sobre el estómago para expulsar el aire retenido.',
            isCorrect: false,
            feedback: 'Grave error. Comprimir el estómago provoca vómito con broncoaspiración letal.',
            vitalImpact: -30,
          },
          {
            id: 'c',
            text: 'Compresiones lentas (40 por minuto) muy superficiales para no fracturar costillas.',
            isCorrect: false,
            feedback: 'Inadecuado. Menos de 100 cpm no genera presión de perfusión coronaria mínima.',
            vitalImpact: -25,
          }
        ]
      },
      {
        stepId: 3,
        narrative: 'Llega el DEA (Desfibrilador Externo Automático). Lo enciendes y colocas los parches en el pecho descubierto del paciente.',
        patientVitals: {
          heartRate: 0,
          spo2: 0,
          consciousness: 'Inconsciente',
          breathing: 'Apnea',
        },
        question: 'El DEA indica: "Analizando el ritmo cardíaco... ¡DESCARGA ACONSEJADA! Cargando...". ¿Qué debes hacer?',
        timeLimitSec: 15,
        options: [
          {
            id: 'a',
            text: 'Gritar "¡TODOS FUERA!", asegurar visualmente que nadie toque al paciente y presionar el botón de descarga.',
            isCorrect: true,
            feedback: '¡Impecable! La seguridad del equipo es primordial antes de descargar energía eléctrica.',
            vitalImpact: +35,
          },
          {
            id: 'b',
            text: 'Seguir dando compresiones mientras el DEA dispara la descarga eléctrica.',
            isCorrect: false,
            feedback: 'Peligroso. Recibirías la descarga eléctrica y podrías entrar en fibrilación ventricular.',
            vitalImpact: -40,
          },
          {
            id: 'c',
            text: 'Apagar el DEA y continuar únicamente con respiraciones boca a boca.',
            isCorrect: false,
            feedback: 'La desfibrilación temprana en fibrilación ventricular es el único tratamiento que restablece el ritmo sinusal.',
            vitalImpact: -30,
          }
        ]
      }
    ]
  },
  {
    id: 'choking_child',
    title: 'Atragantamiento Total en Niño (4 Años)',
    category: 'Emergencias Pediátricas',
    difficulty: 'Intermedio',
    patientDesc: 'Niño de 4 años comiendo uvas enteras. De repente se lleva las manos a la garganta, con ojos abiertos en pánico, sin sonido ni tos.',
    steps: [
      {
        stepId: 1,
        narrative: 'El niño no puede toser, no emite voz y sus labios comienzan a ponerse cianóticos (azulados). Obstrucción total.',
        patientVitals: {
          heartRate: 140,
          spo2: 78,
          consciousness: 'Alerta',
          breathing: 'Apnea',
        },
        question: '¿Cuál es la maniobra de desobstrucción indicada en este niño consciente?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'Colocarse detrás, rodear la cintura con los brazos y realizar compresiones abdominales (Heimlich) hacia arriba y adentro.',
            isCorrect: true,
            feedback: '¡Correcto! En niños mayores de 1 año conscientes, se realizan compresiones subdiafragmáticas de Heimlich.',
            vitalImpact: +30,
          },
          {
            id: 'b',
            text: 'Meter el dedo a ciegas en la garganta para intentar pescar el objeto.',
            isCorrect: false,
            feedback: '¡Peligro! El barrido digital a ciegas empuja el cuerpo extraño más profundo en la tráquea.',
            vitalImpact: -35,
          },
          {
            id: 'c',
            text: 'Darle agua rápidamente para que resbale el objeto.',
            isCorrect: false,
            feedback: 'Letal. Los líquidos en vía aérea ocluida saturan los bronquios causando asfixia fulminante.',
            vitalImpact: -40,
          }
        ]
      },
      {
        stepId: 2,
        narrative: 'Tras 3 compresiones vigorosas hacia arriba, el niño expulsa la uva, toma una bocanada de aire y comienza a llorar con fuerza.',
        patientVitals: {
          heartRate: 110,
          spo2: 98,
          consciousness: 'Alerta',
          breathing: 'Normal',
        },
        question: 'El niño ya respira con normalidad y el llanto es claro. ¿Qué conducta sigue?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'Mantenerlo en brazos calmadamente y llevarlo a valoración médica de urgencias para descartar lesiones internas o aspiración.',
            isCorrect: true,
            feedback: '¡Excelente! Aunque se desobstruya, siempre se debe revisar que no haya laceraciones o edema laringeo.',
            vitalImpact: +20,
          },
          {
            id: 'b',
            text: 'Hacerle beber leche y dejarlo correr inmediatamente.',
            isCorrect: false,
            feedback: 'Incorrecto. La mucosa traqueal puede estar inflamada.',
            vitalImpact: -10,
          }
        ]
      }
    ]
  },
  {
    id: 'arterial_bleeding',
    title: 'Hemorragia Arterial Masiva por Herida de Sierra',
    category: 'Trauma & Control de Hemorragias (Stop the Bleed)',
    difficulty: 'Avanzado',
    patientDesc: 'Trabajador de carpintería sufre un corte profundo en el antebrazo. La sangre brota en chorros pulsátiles de color rojo brillante.',
    steps: [
      {
        stepId: 1,
        narrative: 'La sangre arterial empapa rápidamente la ropa y el piso. El paciente está pálido y sudoroso.',
        patientVitals: {
          heartRate: 125,
          spo2: 95,
          consciousness: 'Alerta',
          breathing: 'Disneico',
        },
        question: '¿Cuál es el primer paso crítico de contención según el protocolo "Stop the Bleed"?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'Aplicar presión directa firme e implacable sobre la herida con apósito limpio o las dos manos con guantes.',
            isCorrect: true,
            feedback: '¡Exacto! La presión directa sobre el foco arterial es la primera línea inmediata de contención.',
            vitalImpact: +20,
          },
          {
            id: 'b',
            text: 'Lavar la herida durante 10 minutos con agua para limpiarla antes de presionar.',
            isCorrect: false,
            feedback: 'Grave. En sangrado arterial, cada 30 segundos sin presión equivalen a pérdida de volemia crítica (shock hipovolémico).',
            vitalImpact: -35,
          },
          {
            id: 'c',
            text: 'Colocar hielo molido dentro de la herida abierta.',
            isCorrect: false,
            feedback: 'Inadecuado. No detiene la presión arterial y produce daño tisular.',
            vitalImpact: -20,
          }
        ]
      },
      {
        stepId: 2,
        narrative: 'La gasa se empapa totalmente en 10 segundos y el flujo pulsátil persiste a través de los apósitos. El sangrado no cede.',
        patientVitals: {
          heartRate: 135,
          spo2: 91,
          consciousness: 'Responde a Voz',
          breathing: 'Disneico',
        },
        question: 'Tienes un torniquete táctico tipo CAT en el botiquín. ¿Cómo lo colocas?',
        timeLimitSec: 20,
        options: [
          {
            id: 'a',
            text: 'Colocarlo 5 a 7 cm por encima de la herida (sin tocar articulaciones), apretar el molinete hasta que cese el sangrado y anotar la hora.',
            isCorrect: true,
            feedback: '¡Excelente ejecución! El torniquete salva vidas en sangrado exanguinante si se aprieta hasta ocluir el pulso distal.',
            vitalImpact: +35,
          },
          {
            id: 'b',
            text: 'Colocarlo flojo directamente sobre el codo y aflojarlo cada 2 minutos.',
            isCorrect: false,
            feedback: 'Peligroso. Aflojar periódicamente el torniquete desaloja coágulos y reinicia el sangrado mortal.',
            vitalImpact: -40,
          }
        ]
      }
    ]
  }
];

export const EmergencySimulatorModal: React.FC<EmergencySimulatorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [selectedCase, setSelectedCase] = useState<SimulationCase>(CASES[0]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [patientVitality, setPatientVitality] = useState(100);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentStep = selectedCase.steps[currentStepIdx];

  // Timer Countdown Engine
  useEffect(() => {
    if (!isOpen || isFinished || isAnswerSubmitted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    setTimeLeft(currentStep.timeLimitSec);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Auto submit timeout penalty
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen, currentStepIdx, selectedCase, isFinished, isAnswerSubmitted]);

  if (!isOpen) return null;

  const handleTimeout = () => {
    setIsAnswerSubmitted(true);
    setPatientVitality((prev) => Math.max(10, prev - 30));
  };

  const handleSelectOption = (optId: string) => {
    if (isAnswerSubmitted) return;
    setSelectedOptionId(optId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOptionId || isAnswerSubmitted) return;
    if (timerRef.current) clearInterval(timerRef.current);

    const chosen = currentStep.options.find((o) => o.id === selectedOptionId);
    if (!chosen) return;

    setIsAnswerSubmitted(true);

    if (chosen.isCorrect) {
      setScore((prev) => prev + 100);
      setPatientVitality((prev) => Math.min(100, prev + chosen.vitalImpact));
    } else {
      setPatientVitality((prev) => Math.max(10, prev + chosen.vitalImpact));
    }
  };

  const handleNextStep = () => {
    if (currentStepIdx + 1 < selectedCase.steps.length) {
      setCurrentStepIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = (caseItem?: SimulationCase) => {
    if (caseItem) setSelectedCase(caseItem);
    setCurrentStepIdx(0);
    setPatientVitality(100);
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  const chosenOption = currentStep?.options.find((o) => o.id === selectedOptionId);

  return (
    <div 
      id="emergency-simulator-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/85 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="emergency-simulator-card"
        className="w-full max-w-3xl bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-700 shadow-2xs">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                <span>Simulador Clínico de Emergencias</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-black rounded-full">
                  Casos AHA / ERC
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Toma decisiones médicas críticas contrarreloj y entrena tu respuesta
              </p>
            </div>
          </div>
          <button
            id="close-simulator-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scenario Selector Ribbon */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar flex-shrink-0">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleReset(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
                selectedCase.id === c.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{c.title}</span>
            </button>
          ))}
        </div>

        {/* Finished / Score View */}
        {isFinished ? (
          <div className="flex-1 overflow-y-auto space-y-4 py-4 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">
                ¡Simulación Clínica Completada!
              </h3>
              <p className="text-xs text-slate-500">
                Caso: {selectedCase.title}
              </p>
            </div>

            {/* Stats Card */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-w-md mx-auto grid grid-cols-2 gap-3 text-left">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Puntuación Total</span>
                <p className="text-xl font-black text-emerald-600">{score} Pts</p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Vitalidad del Paciente</span>
                <p className={`text-xl font-black ${patientVitality > 60 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {patientVitality}%
                </p>
              </div>
            </div>

            <div className="max-w-md mx-auto p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 text-left">
              <p className="font-bold flex items-center gap-1.5 mb-0.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Evaluación del Entrenador:
              </p>
              <p>
                {patientVitality >= 80 
                  ? '¡Excelente manejo de la escena y priorización de maniobras salvavidas! Cumples con los estándares de la American Heart Association.' 
                  : 'Caso resuelto, pero se recomienda repasar los tiempos de respuesta y evitar intervenciones contraindicadas.'}
              </p>
            </div>

            <div className="pt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleReset()}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reintentar este Caso</span>
              </button>
            </div>
          </div>
        ) : (
          /* Active Simulation Step */
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            {/* Top Vitals Dashboard & Countdown Timer */}
            <div className="p-3 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-2 shadow-md">
              {/* Vitals indicators */}
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <Heart className={`w-4 h-4 ${currentStep.patientVitals.heartRate > 0 ? 'text-red-400 animate-pulse' : 'text-slate-500'}`} />
                  <span className="font-bold text-red-300">FC: {currentStep.patientVitals.heartRate > 0 ? `${currentStep.patientVitals.heartRate} lpm` : '0 (Paro)'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold text-cyan-300">SpO2: {currentStep.patientVitals.spo2}%</span>
                </div>
                <div className="hidden sm:block text-[11px] text-slate-400">
                  Estado: <strong className="text-white">{currentStep.patientVitals.consciousness}</strong>
                </div>
              </div>

              {/* Countdown Timer */}
              <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1 rounded-xl border border-slate-700">
                <Clock className={`w-3.5 h-3.5 ${timeLeft <= 5 ? 'text-red-400 animate-bounce' : 'text-amber-400'}`} />
                <span className={`text-xs font-black ${timeLeft <= 5 ? 'text-red-400' : 'text-amber-300'}`}>
                  {timeLeft}s
                </span>
              </div>
            </div>

            {/* Vitality Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>Vitalidad del Paciente:</span>
                <span className={patientVitality > 50 ? 'text-emerald-700' : 'text-red-700'}>{patientVitality}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    patientVitality > 60 ? 'bg-emerald-500' : patientVitality > 30 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${patientVitality}%` }}
                />
              </div>
            </div>

            {/* Narrative Context Card */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5">
              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
                <span>Paso {currentStepIdx + 1} de {selectedCase.steps.length}</span>
                <span>Dificultad: {selectedCase.difficulty}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                {currentStep.narrative}
              </p>
              <p className="text-xs sm:text-sm font-black text-emerald-950 pt-1">
                {currentStep.question}
              </p>
            </div>

            {/* Options List */}
            <div className="space-y-2">
              {currentStep.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let optStyle = 'bg-white border-slate-200 hover:border-slate-300 text-slate-800';

                if (isAnswerSubmitted) {
                  if (opt.isCorrect) {
                    optStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-1 ring-emerald-300';
                  } else if (isSelected && !opt.isCorrect) {
                    optStyle = 'bg-red-50 border-red-400 text-red-950 ring-1 ring-red-300';
                  } else {
                    optStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                  }
                } else if (isSelected) {
                  optStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-xs ring-1 ring-emerald-400';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all text-xs sm:text-sm font-semibold flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${optStyle}`}
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                      {opt.id.toUpperCase()}
                    </span>
                    <span className="flex-1 leading-snug">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Feedback Rationale Box */}
            {isAnswerSubmitted && chosenOption && (
              <div className={`p-3 rounded-2xl border text-xs animate-fade-in ${
                chosenOption.isCorrect 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}>
                <p className="font-bold flex items-center gap-1.5 mb-0.5">
                  {chosenOption.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>¡Respuesta Correcta! (+100 pts)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>Decisión Inadecuada</span>
                    </>
                  )}
                </p>
                <p className="mt-1 leading-relaxed">
                  {chosenOption.feedback}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Modal Action Controls Footer */}
        {!isFinished && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-shrink-0">
            <span className="text-xs text-slate-400 font-bold">
              Puntos: <strong className="text-slate-800">{score}</strong>
            </span>

            {isAnswerSubmitted ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <span>{currentStepIdx + 1 < selectedCase.steps.length ? 'Siguiente Paso' : 'Ver Resultados'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!selectedOptionId}
                onClick={handleSubmitAnswer}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-black rounded-xl text-xs transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed"
              >
                Confirmar Decisión
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
