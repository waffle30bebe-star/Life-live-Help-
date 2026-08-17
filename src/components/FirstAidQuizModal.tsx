import React, { useState } from 'react';
import { 
  X, 
  Award, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Share2, 
  Sparkles, 
  ArrowRight,
  BookOpen,
  GraduationCap
} from 'lucide-react';
import { Language } from '../types';

interface FirstAidQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface Question {
  id: number;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'Atragantamiento (Adultos)',
    scenario: 'Una persona se lleva las manos al cuello, tose débilmente y no puede hablar. ¿Cuál es tu primera acción?',
    options: [
      'Darle un vaso de agua inmediatamente.',
      'Dar 5 golpes interescapulares seguidos de 5 compresiones abdominales (Maniobra de Heimlich).',
      'Acostarlo boca arriba y levantar sus piernas.',
      'Esperar 10 minutos a que tosa solo.'
    ],
    correctIndex: 1,
    explanation: 'Si la obstrucción es total (no puede hablar ni toser con fuerza), se debe iniciar inmediatamente la Maniobra de Heimlich con 5 golpes en la espalda y 5 compresiones bajo el esternón.'
  },
  {
    id: 2,
    category: 'Mordeduras de Serpiente',
    scenario: 'En una caminata, una víbora muerde a tu compañero en la pierna. ¿Qué NO debes hacer jamás?',
    options: [
      'Retirar anillos o ropa apretada y mantener el miembro inmovilizado bajo el nivel del corazón.',
      'Succionar el veneno con la boca, cortar la herida o aplicar un torniquete apretado.',
      'Lavar la zona con agua y jabón suave sin frotar con fuerza.',
      'Tomar una foto segura del reptil para el centro médico.'
    ],
    correctIndex: 1,
    explanation: 'Succionar con la boca o aplicar torniquetes provoca necrosis severa e infección bacteriana mortal. Solo se debe inmovilizar, retirar prendas compresivas y acudir de urgencia.'
  },
  {
    id: 3,
    category: 'RCP Básica (AHA)',
    scenario: 'Una persona colapsa, no responde y no respira normalmente. ¿A qué ritmo debes dar las compresiones torácicas?',
    options: [
      'A 60 compresiones por minuto muy suaves.',
      'A un ritmo de 100 a 120 compresiones por minuto (ritmo de "Stayin\' Alive").',
      'Dar 1 compresión cada 5 segundos alternando con agua.',
      'Solo dar respiraciones boca a boca sin comprimir el pecho.'
    ],
    correctIndex: 1,
    explanation: 'El estándar AHA/ERC exige entre 100 y 120 compresiones por minuto con una profundidad de 5 a 6 cm en adultos, permitiendo la reexpansión torácica completa.'
  },
  {
    id: 4,
    category: 'Quemaduras Térmicas',
    scenario: 'Te salpica aceite hirviendo en el antebrazo. ¿Cuál es el tratamiento inmediato correcto?',
    options: [
      'Untar mantequilla, pasta de dientes o clara de huevo sobre la quemadura.',
      'Enfriar con agua corriente de grifo a temperatura ambiente durante 15 a 20 minutos.',
      'Romper todas las ampollas (flictenas) con una aguja.',
      'Aplicar cubos de hielo directamente sobre la piel viva.'
    ],
    correctIndex: 1,
    explanation: 'El agua corriente tibia/fresca detiene la propagación del calor. El hielo directo produce quemadura por congelación y los remedios caseros como pasta dental causan graves infecciones.'
  },
  {
    id: 5,
    category: 'Hemorragias Graves',
    scenario: 'Una herida profunda en el muslo sangra a chorros de forma pulsátil. ¿Qué medida prioritaria debes tomar?',
    options: [
      'Presión directa firme y continua con apósito limpio / gasas y llamar al 911 de inmediato.',
      'Lavar la herida bajo chorro de agua durante media hora.',
      'Colocar alcohol puro o vinagre dentro del corte.',
      'Dejar que sangre un poco para que limpie la toxina.'
    ],
    correctIndex: 0,
    explanation: 'El sangrado pulsátil es de origen arterial. Requiere presión directa firme sin retirar el primer apósito (añadir más encima si se empapa) y empaquetamiento si es necesario.'
  }
];

export const FirstAidQuizModal: React.FC<FirstAidQuizModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div 
      id="first-aid-quiz-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="first-aid-quiz-card"
        className="w-full max-w-xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Simulador & Quiz de Primeros Auxilios
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Ponte a prueba en 3 minutos con casos clínicos reales
              </p>
            </div>
          </div>
          <button
            id="close-quiz-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Content */}
        {!isFinished ? (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {/* Progress indicator */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span className="text-emerald-700 uppercase tracking-wider font-black">
                {currentQ.category}
              </span>
              <span>Pregunta {currentIndex + 1} de {QUIZ_QUESTIONS.length}</span>
            </div>

            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-600 h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Scenario prompt */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
              <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {currentQ.scenario}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-100 border-red-500 text-red-950 font-bold';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-white border border-slate-300 text-slate-600 font-bold text-xs flex items-center justify-center flex-shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>

                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback / Explanation after answer */}
            {isAnswered && (
              <div className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-1 animate-fade-in ${
                selectedOption === currentQ.correctIndex 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950' 
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}>
                <p className="font-black text-xs uppercase tracking-wide">
                  {selectedOption === currentQ.correctIndex ? '¡Excelente respuesta!' : 'Respuesta recomendada por protocolos médicos:'}
                </p>
                <p>{currentQ.explanation}</p>
              </div>
            )}
          </div>
        ) : (
          /* Finished Result View */
          <div className="flex-1 overflow-y-auto space-y-4 text-center py-4">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 border border-emerald-300 text-emerald-700 mx-auto flex items-center justify-center shadow-md">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">
                {score === QUIZ_QUESTIONS.length ? '¡Puntaje Perfecto! Nivel Rescatista Experto' : `Obtuviste ${score} de ${QUIZ_QUESTIONS.length} aciertos`}
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                {score >= 4
                  ? 'Tienes conocimientos sólidos para actuar con calma y salvar vidas en situaciones críticas.'
                  : 'Repasa las guías médicas en Life Live Help para perfeccionar tu respuesta ante imprevistos.'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-w-sm mx-auto text-xs text-slate-700">
              <span className="font-black text-slate-900 block mb-1">Insignia Obtenida</span>
              <span className="font-bold text-emerald-700 text-sm">
                🎖️ Primer Respondiente Certificado Life Live Help
              </span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          {!isFinished ? (
            <>
              <span className="text-[11px] text-slate-400 font-medium">
                Puntaje actual: {score}/{QUIZ_QUESTIONS.length}
              </span>
              <button
                type="button"
                onClick={handleNextQuestion}
                disabled={!isAnswered}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>{currentIndex + 1 === QUIZ_QUESTIONS.length ? 'Ver Resultados' : 'Siguiente'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="w-full flex items-center justify-between">
              <button
                type="button"
                onClick={handleRestart}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reintentar Quiz</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-xs"
              >
                Cerrar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
