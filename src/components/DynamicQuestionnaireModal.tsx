import React, { useState } from 'react';
import { 
  X, 
  HelpCircle, 
  CheckCircle2, 
  Send, 
  AlertTriangle, 
  Sliders, 
  Activity,
  ArrowRight,
  Flame
} from 'lucide-react';
import { AnalysisResult, Language, DynamicQuestion } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface DynamicQuestionnaireModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AnalysisResult;
  lang: Language;
  onUpdateAnalysis: (updatedResult: Partial<AnalysisResult>) => void;
}

export const DynamicQuestionnaireModal: React.FC<DynamicQuestionnaireModalProps> = ({
  isOpen,
  onClose,
  result,
  lang,
  onUpdateAnalysis,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  const defaultQuestions: DynamicQuestion[] = [
    {
      id: 'q_progression_time',
      question: '¿Cómo ha evolucionado el dolor en las últimas horas?',
      type: 'choice',
      options: ['Disminuyendo', 'Estable', 'Aumentando progresivamente', 'Dolor insoportable con espasmos musculares'],
    },
    {
      id: 'q_swelling_spread',
      question: '¿El enrojecimiento o hinchazón ha sobrepasado los 5 cm desde la picadura?',
      type: 'boolean',
    },
    {
      id: 'q_systemic_symptoms',
      question: '¿Siente sudoración fría, náuseas intensas, fiebre, mareo o visión borrosa?',
      type: 'boolean',
    },
    {
      id: 'q_tetanus_history',
      question: '¿Ha recibido la vacuna antitetánica en los últimos 5 a 10 años?',
      type: 'choice',
      options: ['Sí (< 5 años)', 'Sí (hace más de 10 años)', 'No me he vacunado / No lo sé'],
    },
  ];

  const questions: DynamicQuestion[] = (result.dynamicQuestions && result.dynamicQuestions.length > 0)
    ? result.dynamicQuestions
    : defaultQuestions;

  const [answers, setAnswers] = useState<Record<string, any>>(result.followupAnswers || {});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChoiceSelect = (qId: string, value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/followup-assess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          previousTriageLevel: result.triageLevel,
          isFauna: result.isFaunaSuspected,
          lang,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al reevaluar');
      }

      const data = await response.json();
      onUpdateAnalysis({
        followupAnswers: answers,
        reassessedUrgency: data.reassessedUrgency,
        reassessedNotes: data.reassessedNotes,
      });
      onClose();
    } catch (err) {
      console.error(err);
      // Fallback local re-assessment
      const spreading = Boolean(answers.q_swelling_spread);
      const systemic = Boolean(answers.q_systemic_symptoms);
      const newLvl = systemic ? 'EMERGENCY' : (spreading ? 'URGENT' : result.triageLevel);

      onUpdateAnalysis({
        followupAnswers: answers,
        reassessedUrgency: newLvl,
        reassessedNotes: systemic
          ? 'Signos sistémicos reportados. Se recomienda atención médica de urgencia.'
          : 'Respuestas registradas en el reporte.',
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      id="dynamic-questionnaire-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div className="w-full max-w-lg bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                {t.dynamicQuestionsTitle}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {t.dynamicQuestionsSubtitle}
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

        {/* Questions List */}
        <div className="space-y-3.5">
          {questions.map((q, idx) => {
            const currentVal = answers[q.id];

            return (
              <div
                key={q.id}
                className="p-3.5 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-2.5"
              >
                <label className="block text-xs font-black text-slate-900">
                  <span className="text-emerald-700 mr-1.5">{idx + 1}.</span>
                  {q.question}
                </label>

                {/* Question Type: Choice */}
                {q.type === 'choice' && q.options && (
                  <div className="space-y-1.5">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleChoiceSelect(q.id, opt)}
                        className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                          currentVal === opt
                            ? 'bg-emerald-600 text-white shadow-2xs'
                            : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        <span>{opt}</span>
                        {currentVal === opt && <CheckCircle2 className="w-4 h-4 text-white flex-shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}

                {/* Question Type: Boolean (Yes / No) */}
                {q.type === 'boolean' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleChoiceSelect(q.id, true)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        currentVal === true
                          ? 'bg-red-600 text-white shadow-2xs'
                          : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-red-50'
                      }`}
                    >
                      <span>Sí, presento este síntoma</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChoiceSelect(q.id, false)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        currentVal === false
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      <span>No / Sin cambios</span>
                    </button>
                  </div>
                )}

                {/* Question Type: Slider */}
                {q.type === 'slider' && (
                  <div>
                    <div className="flex justify-between text-xs text-slate-600 font-bold mb-1">
                      <span>Nivel: {currentVal ?? 5}</span>
                    </div>
                    <input
                      type="range"
                      min={q.min ?? 0}
                      max={q.max ?? 10}
                      value={currentVal ?? 5}
                      onChange={(e) => handleChoiceSelect(q.id, Number(e.target.value))}
                      className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Actualizando evaluación...' : t.btnSubmitFollowup}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
