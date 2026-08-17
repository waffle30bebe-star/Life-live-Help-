import React, { useState } from 'react';
import { 
  X, 
  History, 
  Trash2, 
  Download, 
  Eye, 
  FileText, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Bot, 
  Scan, 
  Share2, 
  ArrowUpRight,
  Stethoscope,
  ChevronRight,
  Filter,
  FileCheck
} from 'lucide-react';
import { ClinicalHistoryRecord, Language, AnalysisResult } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { 
  generateMedicalPdfReport, 
  exportFullClinicalDossierPDF, 
  generateChatConsultationPdf 
} from '../utils/pdfGenerator';

interface ClinicalHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  records: ClinicalHistoryRecord[];
  onSelectRecord: (result: AnalysisResult) => void;
  onDeleteRecord: (id: string) => void;
  onClearAllRecords: () => void;
}

export const ClinicalHistoryModal: React.FC<ClinicalHistoryModalProps> = ({
  isOpen,
  onClose,
  lang,
  records,
  onSelectRecord,
  onDeleteRecord,
  onClearAllRecords,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
  const [filterType, setFilterType] = useState<'ALL' | 'TRIAGE_SCAN' | 'CHAT_CONSULTATION'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetailRecord, setSelectedDetailRecord] = useState<ClinicalHistoryRecord | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (!isOpen) return null;

  const filteredRecords = records.filter((rec) => {
    const matchesType = filterType === 'ALL' || rec.type === filterType;
    const matchesSearch = searchQuery.trim() === '' || 
      rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (rec.suspectedCause && rec.suspectedCause.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const getTriageBadge = (level?: string) => {
    switch (level) {
      case 'EMERGENCY':
        return (
          <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-800 text-[10px] font-black uppercase border border-red-200">
            {t.levelEmergency || 'EMERGENCIA'}
          </span>
        );
      case 'URGENT':
        return (
          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-black uppercase border border-amber-300">
            {t.levelUrgent || 'URGENTE'}
          </span>
        );
      case 'MODERATE':
        return (
          <span className="px-2 py-0.5 rounded-md bg-yellow-100 text-yellow-900 text-[10px] font-bold uppercase border border-yellow-300">
            {t.levelModerate || 'MODERADO'}
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase border border-emerald-200">
            {t.levelMild || 'LEVE / CUIDADO EN CASA'}
          </span>
        );
    }
  };

  const handleExportPDF = (rec: ClinicalHistoryRecord) => {
    if (rec.fullResult) {
      generateMedicalPdfReport(rec.fullResult, lang);
    } else {
      generateChatConsultationPdf(rec, lang);
    }
  };

  const handleExportAllPDF = () => {
    if (records.length === 0) return;
    exportFullClinicalDossierPDF(records, lang);
  };

  return (
    <div 
      id="clinical-history-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="clinical-history-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                {t.clinicalHistoryTitle || 'Historial Clínico de Consultas IA'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {t.clinicalHistorySubtitle || 'Registro privado local de todos los análisis y triajes realizados'}
              </p>
            </div>
          </div>
          <button
            id="close-history-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Export Banner for Emergency Services */}
        {records.length > 0 && (
          <div className="bg-gradient-to-r from-emerald-700 via-teal-800 to-slate-900 p-3 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-2.5 shadow-md flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-emerald-300">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wide">
                  Expediente Clínico en PDF (Dossier Médico)
                </h4>
                <p className="text-[11px] text-emerald-100/90 font-medium">
                  Genera un documento PDF estructurado con todos los triajes para entregar a paramédicos o urgencias.
                </p>
              </div>
            </div>
            <button
              id="export-full-dossier-pdf-btn"
              type="button"
              onClick={handleExportAllPDF}
              className="w-full sm:w-auto px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer flex-shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PDF ({records.length})</span>
            </button>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t.searchHistoryPlaceholder || 'Buscar por síntoma, causa o especie...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Type Filter Buttons */}
          <div className="flex items-center gap-1 bg-emerald-50/70 p-1 rounded-xl border border-emerald-200/80">
            <button
              type="button"
              onClick={() => setFilterType('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === 'ALL'
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todos ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterType('TRIAGE_SCAN')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                filterType === 'TRIAGE_SCAN'
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Scan className="w-3 h-3" />
              <span>Fotos</span>
            </button>
            <button
              type="button"
              onClick={() => setFilterType('CHAT_CONSULTATION')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                filterType === 'CHAT_CONSULTATION'
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bot className="w-3 h-3" />
              <span>Life Helper</span>
            </button>
          </div>
        </div>

        {/* Records Content / List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 min-h-[220px]">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-10 px-4 space-y-2 bg-slate-50/50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                {t.noHistoryRecords || 'Sin registros clínicos aún'}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                {t.noHistoryHelp || 'Cada foto que analices con la IA y cada consulta médica en Life Helper se guardará automáticamente en este historial médico para tu seguimiento.'}
              </p>
            </div>
          ) : (
            filteredRecords.map((rec) => {
              const isScan = rec.type === 'TRIAGE_SCAN';

              return (
                <div
                  key={rec.id}
                  className="p-3.5 bg-white hover:bg-emerald-50/30 border border-slate-200/90 hover:border-emerald-300 rounded-2xl transition-all shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {/* Thumbnail or Icon */}
                    {rec.imageDataUrl ? (
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 bg-slate-100">
                        <img 
                          src={rec.imageDataUrl} 
                          alt="Foto lesión" 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isScan ? 'bg-emerald-100 text-emerald-700' : 'bg-sky-100 text-sky-700'
                      }`}>
                        {isScan ? <Scan className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
                      </div>
                    )}

                    {/* Metadata & Description */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-black text-slate-900 truncate">
                          {rec.title}
                        </span>
                        {rec.triageLevel && getTriageBadge(rec.triageLevel)}
                        {rec.isFauna && (
                          <span className="px-1.5 py-0.2 rounded bg-amber-50 text-amber-900 border border-amber-200 text-[9px] font-bold">
                            ⚠️ Fauna
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-600 line-clamp-2 font-medium">
                        {rec.summary}
                      </p>

                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {rec.dateFormatted}
                        </span>
                        {rec.suspectedCause && (
                          <span className="truncate text-slate-500 font-sans font-semibold">
                            • {rec.suspectedCause}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    {/* View detailed result if scan */}
                    {rec.fullResult && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectRecord(rec.fullResult!);
                          onClose();
                        }}
                        className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                        title="Ver reporte completo"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Ver Reporte</span>
                      </button>
                    )}

                    {/* Export PDF / Text */}
                    <button
                      type="button"
                      onClick={() => handleExportPDF(rec)}
                      className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                      title="Descargar reporte"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    {/* Delete single record */}
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(rec.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Eliminar registro"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer controls: Clear All & Privacy Notice */}
        <div className="pt-3 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-2 flex-shrink-0">
          <p className="text-[10.5px] text-slate-500 font-medium">
            🔒 Guardado localmente en tu dispositivo. Tu privacidad médica está protegida.
          </p>

          {records.length > 0 && (
            <div>
              {showClearConfirm ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-red-600 font-bold">¿Borrar todo el historial?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAllRecords();
                      setShowClearConfirm(false);
                    }}
                    className="px-2.5 py-1 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 cursor-pointer"
                  >
                    Sí, borrar
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(false)}
                    className="px-2.5 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-300 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(true)}
                  className="text-xs text-red-600 hover:text-red-700 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Vaciar Historial</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
