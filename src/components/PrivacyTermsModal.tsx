import React, { useState } from 'react';
import { 
  ShieldCheck, 
  X, 
  FileText, 
  Lock, 
  AlertTriangle, 
  EyeOff, 
  HardDrive, 
  CheckCircle2,
  Stethoscope,
  Globe2,
  Cpu,
  Download
} from 'lucide-react';
import { Language } from '../types';

interface PrivacyTermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialTab?: 'privacy' | 'terms' | 'ethics';
}

export const PrivacyTermsModal: React.FC<PrivacyTermsModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialTab = 'privacy',
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'ethics'>(initialTab);

  if (!isOpen) return null;

  return (
    <div 
      id="privacy-terms-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="privacy-terms-modal-card"
        className="w-full max-w-2xl bg-white border border-emerald-100 rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] flex flex-col space-y-4"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-2xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider">
                Políticas de Privacidad y Términos Médicos
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Transparencia médica, confidencialidad de datos y responsabilidades de uso
              </p>
            </div>
          </div>
          <button
            id="close-privacy-terms-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-1.5 bg-emerald-50/70 p-1 rounded-xl border border-emerald-200/80 flex-shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Privacidad y Datos</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'terms'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Términos y Deslinde</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('ethics')}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'ethics'
                ? 'bg-emerald-700 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Ética de IA Médica</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs text-slate-700 leading-relaxed font-sans">
          {activeTab === 'privacy' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold">
                  <HardDrive className="w-4 h-4 text-emerald-700" />
                  <span>Principio de Soberanía y Almacenamiento 100% Local</span>
                </div>
                <p className="text-slate-600">
                  Todas las fotografías de heridas, picaduras, historiales clínicos, fichas médicas ICE y conversaciones con Life Helper se almacenan <strong>estrictamente en el navegador web de tu dispositivo (LocalStorage)</strong>. Ninguna base de datos remota almacena tu identidad o registro biométrico.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <EyeOff className="w-4 h-4 text-emerald-700" />
                  1. Procesamiento Efímero y Anónimo de Imágenes
                </h3>
                <p>
                  Cuando envías una fotografía de una lesión para análisis visual por IA, la imagen es transmitida a través de conexiones cifradas TLS/HTTPS al endpoint de inferencia. La imagen se procesa exclusivamente en memoria para calcular el triaje y <strong>es destruida de la memoria del servidor de inmediato</strong> sin asociarse a tu nombre o número de teléfono.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  2. Cero Venta de Datos Médicos
                </h3>
                <p>
                  Life Live Help opera bajo un modelo de salud abierta comunitaria. <strong>Jamás vendemos, alquilamos ni compartimos</strong> información médica con aseguradoras, empresas farmacéuticas o redes publicitarias.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  3. Derecho de Eliminación y Control Total
                </h3>
                <p>
                  Tienes la potestad de eliminar registros individuales o vaciar tu historial clínico y ficha médica en cualquier momento mediante el botón de "Vaciar Historial" o borrando la caché de tu navegador.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="p-3.5 bg-amber-50 border border-amber-300/80 rounded-2xl space-y-1.5 text-amber-950">
                <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wide">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  <span>Aviso Médico Obligatorio y Deslinde Legal</span>
                </div>
                <p className="text-[11.5px] leading-normal font-medium">
                  Life Live Help es una herramienta de orientación informativa, primeros auxilios y triaje preliminar asistido por IA. <strong>NO sustituye el criterio, diagnóstico ni tratamiento de un médico profesional o servicio de emergencias (911).</strong>
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm">
                  1. Naturaleza del Servicio de Triaje
                </h3>
                <p>
                  El resultado del triaje clasifica el nivel aparente de urgencia para ayudar al usuario a tomar decisiones informadas (como acudir de inmediato a un hospital o aplicar medidas de primeros auxilios). No constituye una receta médica ni garantiza la ausencia de complicaciones internas no visibles.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm">
                  2. Casos de Emergencia Vital Inmediata
                </h3>
                <p>
                  Si el paciente presenta inconsciencia, dificultad para respirar, dolor opresivo en el pecho, hemorragia pulsátil incontrolable, hinchazón facial súbita (anafilaxia) o signos neurológicos graves, <strong>debe llamar inmediatamente al 911 o al número de emergencias local</strong> sin demorarse en la aplicación.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm">
                  3. Limitación de Responsabilidad
                </h3>
                <p>
                  El usuario asume la responsabilidad en la aplicación de las técnicas de primeros auxilios y reconoce que la calidad del análisis de IA depende de la claridad de la foto y la veracidad de los datos aportados.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'ethics' && (
            <div className="space-y-3.5 animate-fade-in">
              <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl space-y-1.5 text-sky-950">
                <div className="flex items-center gap-2 font-bold">
                  <Stethoscope className="w-4 h-4 text-sky-700" />
                  <span>Estándares de IA Clínica y Reducción de Riesgos</span>
                </div>
                <p className="text-slate-600">
                  Nuestros modelos están calibrados con prompts de seguridad clínica que priorizan la detección de signos de alarma (*red flags*) y aplican protocolos de primeros auxilios avalados por la OMS y la Cruz Roja.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm">
                  1. Principio de Precaución Máxima
                </h3>
                <p>
                  Ante la menor sospecha de compromiso sistémico, necrosis acelerada o envenenamiento por fauna de alto riesgo (como serpientes Bothrops/Crotalus o arañas Loxosceles/Latrodectus), la IA eleva automáticamente el nivel a <strong>Emergencia Crítica</strong> e indica el tiempo límite de aplicación del antídoto.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-black text-slate-900 text-sm">
                  2. Prohibición Explícita de Remedios Peligrosos
                </h3>
                <p>
                  El sistema bloquea activamente prácticas populares dañinas (como realizar incisiones, succionar veneno, aplicar torniquetes en picaduras de serpiente, o colocar hielo directo en quemaduras graves) conforme a consensos médicos toxicológicos globales.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-emerald-100 flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-slate-500 font-mono">
            Versión Normativa: 2026.1 • Certificado Abierto
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-2xs"
          >
            Entendido y Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};
