import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Clock, 
  HelpCircle, 
  Download, 
  RotateCcw, 
  Bug, 
  HeartHandshake, 
  ChevronRight, 
  Stethoscope,
  Activity,
  Check,
  TrendingUp,
  Building2,
  Award
} from 'lucide-react';
import { AnalysisResult, Language, TriageLevel } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { generateMedicalPdfReport } from '../utils/pdfGenerator';

interface AnalysisResultViewProps {
  result: AnalysisResult;
  lang: Language;
  onOpenQuestionnaire: () => void;
  onResetScan: () => void;
  onSelectFaunaDetails: (faunaId: string) => void;
  onOpenWoundEvolution?: () => void;
  onOpenHospitals?: () => void;
  onOpenStandards?: () => void;
}

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({
  result,
  lang,
  onOpenQuestionnaire,
  onResetScan,
  onSelectFaunaDetails,
  onOpenWoundEvolution,
  onOpenHospitals,
  onOpenStandards,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Effective triage level (reassessed or original)
  const currentUrgency: TriageLevel = result.reassessedUrgency || result.triageLevel;

  const toggleStep = (stepNumber: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepNumber]: !prev[stepNumber],
    }));
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      await generateMedicalPdfReport(result, lang);
    } catch (err) {
      console.error('PDF generation error:', err);
      alert('No se pudo generar el PDF. Intente de nuevo.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Triage urgency visual styling
  const triageConfig = {
    EMERGENCY: {
      title: t.triageEmergency,
      desc: t.triageEmergencyDesc,
      bg: 'bg-red-50 border-red-300 text-red-950',
      badgeBg: 'bg-red-600 text-white',
      border: 'border-red-400',
      icon: ShieldAlert,
      pulse: 'animate-pulse-emergency',
    },
    URGENT: {
      title: t.triageUrgent,
      desc: t.triageUrgentDesc,
      bg: 'bg-orange-50 border-orange-300 text-orange-950',
      badgeBg: 'bg-orange-600 text-white',
      border: 'border-orange-400',
      icon: AlertTriangle,
      pulse: 'animate-pulse-urgent',
    },
    MODERATE: {
      title: t.triageModerate,
      desc: t.triageModerateDesc,
      bg: 'bg-amber-50 border-amber-300 text-amber-950',
      badgeBg: 'bg-amber-500 text-slate-900 font-bold',
      border: 'border-amber-400',
      icon: Clock,
      pulse: '',
    },
    MILD_HOMECARE: {
      title: t.triageHomecare,
      desc: t.triageHomecareDesc,
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-950',
      badgeBg: 'bg-emerald-600 text-white',
      border: 'border-emerald-400',
      icon: CheckCircle,
      pulse: '',
    },
  }[currentUrgency] || {
    title: t.triageModerate,
    desc: t.triageModerateDesc,
    bg: 'bg-amber-50 border-amber-300 text-amber-950',
    badgeBg: 'bg-amber-500 text-slate-900 font-bold',
    border: 'border-amber-400',
    icon: Clock,
    pulse: '',
  };

  const UrgencyIcon = triageConfig.icon;

  return (
    <div id="analysis-result-view" className="w-full max-w-xl mx-auto space-y-4 animate-fade-in pb-12">
      {/* Triage Urgency Header Card */}
      <div 
        id="triage-urgency-banner"
        className={`p-4 sm:p-5 rounded-2xl border-2 ${triageConfig.bg} shadow-sm relative overflow-hidden ${triageConfig.pulse}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${triageConfig.badgeBg} shadow-sm flex-shrink-0`}>
              <UrgencyIcon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10.5px] uppercase font-bold tracking-wider opacity-75">
                Resultado de Triaje Visual
              </span>
              <h2 className="text-base sm:text-lg font-black tracking-tight">
                {triageConfig.title}
              </h2>
            </div>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed font-medium">
          {triageConfig.desc}
        </p>

        {result.reassessedNotes && (
          <div className="mt-3 p-2.5 rounded-xl bg-white/90 border border-emerald-200 text-[11.5px] text-slate-800 shadow-2xs font-medium">
            <span className="font-bold text-emerald-800">Reevaluación Dinámica: </span>
            {result.reassessedNotes}
          </div>
        )}
      </div>

      {/* Mandatory Medical Disclaimer Box */}
      <div 
        id="mandatory-disclaimer-alert"
        className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950 shadow-2xs"
      >
        <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
        <p className="text-[11.5px] leading-relaxed font-medium">
          {result.disclaimer || t.disclaimerBanner}
        </p>
      </div>

      {/* Visual Findings & Suspected Cause */}
      <div 
        id="visual-diagnosis-card"
        className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between pb-2 border-b border-emerald-100">
          <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
            <Stethoscope className="w-4 h-4 text-emerald-600" />
            <span>{t.resultHeaderTitle}</span>
          </div>
          {result.rawModelName && (
            <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              {result.rawModelName}
            </span>
          )}
        </div>

        <div>
          <span className="block text-[11px] font-bold text-slate-500 mb-0.5">
            {t.suspectedCondition}:
          </span>
          <p className="text-base font-black text-emerald-800">
            {result.suspectedCause}
          </p>
        </div>

        <div>
          <span className="block text-[11px] font-bold text-slate-500 mb-0.5">
            {t.visualFindings}:
          </span>
          <p className="text-xs text-slate-700 leading-relaxed bg-emerald-50/40 p-3 rounded-xl border border-emerald-100 font-medium">
            {result.visualAssessment}
          </p>
        </div>
      </div>

      {/* Fauna / Venom Alert Card (If Fauna Suspected) */}
      {result.isFaunaSuspected && result.faunaOrientation && (
        <div 
          id="fauna-specialized-alert-card"
          className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border-2 border-amber-300 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 border border-amber-300">
                <Bug className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-950">
                  {t.faunaAlertTitle}
                </h3>
                <span className="text-xs text-amber-900 font-bold">
                  {t.faunaIdentifiedAs} {result.faunaOrientation.category} ({result.faunaOrientation.riskLevel})
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white rounded-xl border border-amber-200 text-xs space-y-1.5 text-slate-800 shadow-2xs font-medium">
            <p>
              <strong className="text-slate-900 font-bold">Especies compatibles: </strong>
              {result.faunaOrientation.possibleSpecies.join(', ')}
            </p>
            <p>
              <strong className="text-slate-900 font-bold">Advertencia clínica: </strong>
              {result.faunaOrientation.keyWarning}
            </p>
            <p>
              <strong className="text-slate-900 font-bold">Ventana de antídoto: </strong>
              {result.faunaOrientation.antivenomRecommendation}
            </p>
          </div>

          {/* Quick Fauna Do's and Don'ts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
              <span className="font-bold flex items-center gap-1 mb-1 text-emerald-800">
                <Check className="w-3.5 h-3.5 text-emerald-600" /> RECOMENDACIÓN CLAVE:
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-[10.5px] font-medium">
                {result.faunaOrientation.specializedDo.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-950">
              <span className="font-bold flex items-center gap-1 mb-1 text-red-800">
                <XCircle className="w-3.5 h-3.5 text-red-600" /> NUNCA HACER:
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-[10.5px] font-medium">
                {result.faunaOrientation.specializedDont.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Step-by-Step First Aid Protocol */}
      <div 
        id="first-aid-protocol-card"
        className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between pb-2 border-b border-emerald-100">
          <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4 text-emerald-600" />
            <span>{t.firstAidProtocol}</span>
          </div>
          <span className="text-[10.5px] text-slate-500 font-medium">
            Marca los pasos realizados
          </span>
        </div>

        <div className="space-y-2">
          {result.firstAidSteps.map((step) => {
            const isDone = Boolean(completedSteps[step.step]);
            return (
              <div
                key={step.step}
                onClick={() => toggleStep(step.step)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                  isDone
                    ? 'bg-emerald-50/70 border-emerald-300 text-slate-700'
                    : 'bg-white border-slate-200/90 hover:border-emerald-300 text-slate-800 shadow-2xs'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0 transition-colors ${
                    isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : step.step}
                </div>

                <div className="flex-1">
                  <h4 className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                    {step.title}
                  </h4>
                  <p className="text-[11.5px] text-slate-600 leading-relaxed mt-0.5 font-medium">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contraindications & Red Flag Symptoms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* DO NOT DO Box */}
        <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-950 space-y-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-black text-red-800 uppercase tracking-wider">
            <XCircle className="w-4 h-4 text-red-600" />
            <span>{t.doNotDoTitle}</span>
          </div>
          <ul className="space-y-1 text-[11px] text-red-900 list-disc list-inside font-medium">
            {result.contraindications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        {/* RED FLAGS Box */}
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-800 uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>{t.redFlagsTitle}</span>
          </div>
          <ul className="space-y-1 text-[11px] text-amber-900 list-disc list-inside font-medium">
            {result.redFlagSymptoms.map((rf, i) => (
              <li key={i}>{rf}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Questions for Doctor */}
      <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 text-slate-800 space-y-2 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-900 uppercase tracking-wider">
          <HelpCircle className="w-4 h-4 text-emerald-700" />
          <span>{t.doctorQuestionsTitle}</span>
        </div>
        <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
          {result.questionsForDoctor.map((q, idx) => (
            <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-emerald-100 shadow-2xs">
              <span className="text-emerald-600 font-bold">•</span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Reliability & Safety Action Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
        {onOpenWoundEvolution && (
          <button
            type="button"
            onClick={onOpenWoundEvolution}
            className="p-2.5 bg-emerald-50/80 hover:bg-emerald-100/90 border border-emerald-200 rounded-xl text-emerald-900 text-xs font-bold flex flex-col items-center justify-center text-center gap-1 shadow-2xs transition-all cursor-pointer"
          >
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <span className="text-[11px]">Evolución (2h/6h/24h)</span>
          </button>
        )}

        {onOpenHospitals && (
          <button
            type="button"
            onClick={onOpenHospitals}
            className="p-2.5 bg-red-50/80 hover:bg-red-100/90 border border-red-200 rounded-xl text-red-900 text-xs font-bold flex flex-col items-center justify-center text-center gap-1 shadow-2xs transition-all cursor-pointer"
          >
            <Building2 className="w-4 h-4 text-red-600" />
            <span className="text-[11px]">Hospitales & Antídotos</span>
          </button>
        )}

        {onOpenStandards && (
          <button
            type="button"
            onClick={onOpenStandards}
            className="col-span-2 sm:col-span-1 p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-800 text-xs font-bold flex flex-col items-center justify-center text-center gap-1 shadow-2xs transition-all cursor-pointer"
          >
            <Award className="w-4 h-4 text-slate-700" />
            <span className="text-[11px]">Criterios & Fuentes</span>
          </button>
        )}
      </div>

      {/* Action Buttons: Dynamic Questionnaire, PDF Download, New Scan */}
      <div className="space-y-2.5 pt-2">
        {/* Dynamic Questionnaire Button */}
        <button
          id="open-dynamic-questionnaire-btn"
          onClick={onOpenQuestionnaire}
          className="w-full py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-98 transition-all cursor-pointer"
        >
          <Activity className="w-4 h-4" />
          <span>{result.followupAnswers ? 'Modificar Cuestionario Dinámico' : 'Responder Cuestionario de Seguimiento IA'}</span>
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>

        {/* Download PDF Button */}
        <button
          id="download-medical-pdf-btn"
          disabled={isGeneratingPdf}
          onClick={handleDownloadPdf}
          className="w-full py-3 px-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-98 shadow-2xs cursor-pointer"
        >
          <Download className="w-4 h-4 text-emerald-600" />
          <span>{isGeneratingPdf ? t.generatingPdf : t.btnDownloadPdf}</span>
        </button>

        {/* Retake / New Scan */}
        <button
          id="retake-new-scan-btn"
          onClick={onResetScan}
          className="w-full py-2.5 px-4 text-slate-500 hover:text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.btnNewScan}</span>
        </button>
      </div>
    </div>
  );
};
