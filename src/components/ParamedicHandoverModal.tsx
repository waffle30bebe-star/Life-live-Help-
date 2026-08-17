import React, { useState } from 'react';
import { 
  X, 
  Stethoscope, 
  Send, 
  Copy, 
  Check, 
  Clock, 
  FileText, 
  AlertCircle, 
  Activity,
  Share2,
  Heart,
  Download
} from 'lucide-react';
import { Language } from '../types';
import { generateHandoverPdf } from '../utils/pdfGenerator';

interface ParamedicHandoverModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ParamedicHandoverModal: React.FC<ParamedicHandoverModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [chiefComplaint, setChiefComplaint] = useState('Dolor torácico / Dificultad respiratoria');
  const [timeElapsed, setTimeElapsed] = useState('Hace 25 minutos');
  const [allergies, setAllergies] = useState('Penicilina (Ninguna conocida)');
  const [medications, setMedications] = useState('Antihipertensivos');
  const [actionsTaken, setActionsTaken] = useState('Posición semisentada, reposo absoluto, aflojar prendas ajustadas');
  const [vitalSigns, setVitalSigns] = useState('Consciente, pulso rápido regular');

  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handoverReport = `📋 REPORTE PRE-HOSPITALARIO (LIFE LIVE HELP)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 PACIENTE: ${patientName || 'No especificado'} (${patientAge ? `${patientAge} años` : 'Edad aprox desconocida'})
⏰ TIEMPO DE EVOLUCIÓN: ${timeElapsed}
🚨 MOTIVO PRINCIPAL: ${chiefComplaint}
🩺 SIGNOS VITALES / ESTADO: ${vitalSigns}
💊 MEDICACIÓN HABITUAL: ${medications}
⚠️ ALERGIAS CONOCIDAS: ${allergies}
🛡️ PRIMEROS AUXILIOS APLICADOS: ${actionsTaken}
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generado con Life Live Help • ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(handoverReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(handoverReport);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <div 
      id="paramedic-handover-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="paramedic-handover-card"
        className="w-full max-w-xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shadow-2xs">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Entrega a Paramédicos & Sala de Choque
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Genera la ficha clínica MIST / SAMPLE lista para WhatsApp o lectura directa
              </p>
            </div>
          </div>
          <button
            id="close-handover-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Fields Form */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Nombre / Identificación</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ej. Juan Pérez"
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Edad</label>
              <input
                type="text"
                value={patientAge}
                onChange={(e) => setPatientAge(e.target.value)}
                placeholder="Ej. 42"
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Motivo / Síntoma Principal</label>
              <input
                type="text"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Tiempo transcurrido</label>
              <input
                type="text"
                value={timeElapsed}
                onChange={(e) => setTimeElapsed(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">Alergias Conocidas</label>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">Medicamentos que toma</label>
            <input
              type="text"
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-700 block mb-1">Primeros Auxilios Aplicados</label>
            <input
              type="text"
              value={actionsTaken}
              onChange={(e) => setActionsTaken(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-emerald-600 outline-none"
            />
          </div>

          {/* Formatted Output Preview */}
          <div className="p-3 bg-slate-900 text-emerald-300 font-mono text-[11px] rounded-2xl whitespace-pre-wrap leading-relaxed shadow-inner">
            {handoverReport}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-emerald-100 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-600" />
                <span>Copiar Ficha</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              generateHandoverPdf({
                patientName,
                patientAge,
                chiefComplaint,
                timeElapsed,
                allergies,
                medications,
                actionsTaken,
                vitalSigns,
              });
            }}
            className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Descargar PDF</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
