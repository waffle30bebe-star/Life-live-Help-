import React from 'react';
import { 
  X, 
  Award, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  Stethoscope, 
  FileCheck2,
  HeartHandshake
} from 'lucide-react';
import { Language } from '../types';
import { MEDICAL_STANDARDS } from '../data/medicalStandards';

interface MedicalStandardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const MedicalStandardsModal: React.FC<MedicalStandardsModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      id="medical-standards-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="medical-standards-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Certificaciones & Fuentes Médicas
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Protocolos clínicos basados en organismos internacionales de salud y toxicología
              </p>
            </div>
          </div>
          <button
            id="close-medical-standards-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 text-xs text-slate-700">
          {/* Trust Banner */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-black text-emerald-950 text-xs uppercase tracking-wide">
                Compromiso de Rigor y Evidencia Clínica
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Life Live Help utiliza árboles de decisión estructurados basados en consensos internacionales. Las indicaciones de primeros auxilios y las banderas rojas de derivación hospitalaria han sido cotejadas con la literatura médica oficial.
              </p>
            </div>
          </div>

          {/* Standards Cards */}
          <div className="space-y-3">
            {MEDICAL_STANDARDS.map((std, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl shadow-2xs transition-all space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded-md">
                        {std.badge}
                      </span>
                      <h4 className="text-xs font-black text-slate-900">
                        {std.title}
                      </h4>
                    </div>
                    <p className="text-[11px] font-bold text-emerald-800">
                      {std.organization}
                    </p>
                  </div>

                  {std.link && (
                    <a
                      href={std.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                      title="Ver fuente oficial"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <p className="text-[11.5px] text-slate-600 leading-relaxed">
                  {std.description}
                </p>
              </div>
            ))}
          </div>

          {/* Triage Matrix Breakdown */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <h4 className="font-black text-xs uppercase text-slate-900 tracking-wide flex items-center gap-1.5">
              <Stethoscope className="w-3.5 h-3.5 text-emerald-700" />
              Matriz de Clasificación de Triaje Clínico
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 bg-red-100/70 border border-red-200 rounded-xl space-y-0.5">
                <span className="font-black text-red-900 uppercase">🔴 NIVEL 1: EMERGENCIA</span>
                <p className="text-red-950 font-medium">Riesgo vital, anafilaxia, veneno neurotóxico, sangrado no cohibible. Tiempo de respuesta: Inmediato (0 min).</p>
              </div>
              <div className="p-2 bg-amber-100/70 border border-amber-300 rounded-xl space-y-0.5">
                <span className="font-black text-amber-950 uppercase">🟠 NIVEL 2: URGENTE</span>
                <p className="text-amber-950 font-medium">Heridas complejas, quemaduras de 2do grado, venenos locales. Evaluación en &lt;60-120 min.</p>
              </div>
              <div className="p-2 bg-yellow-100/70 border border-yellow-300 rounded-xl space-y-0.5">
                <span className="font-black text-yellow-950 uppercase">🟡 NIVEL 3: MODERADO</span>
                <p className="text-yellow-950 font-medium">Heridas limpias suturables o picaduras dolorosas no letales. Evaluación médica electiva.</p>
              </div>
              <div className="p-2 bg-emerald-100/70 border border-emerald-200 rounded-xl space-y-0.5">
                <span className="font-black text-emerald-950 uppercase">🟢 NIVEL 4: CUIDADO EN CASA</span>
                <p className="text-emerald-950 font-medium">Lesiones superficiales, curaciones asépticas y vigilancia de signos de alarma.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-slate-500 font-mono">
            Código Deontológico Abierto • 2026
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-2xs"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};
