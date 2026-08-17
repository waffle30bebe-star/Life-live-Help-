import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Upload, 
  RefreshCw, 
  Sparkles, 
  Info, 
  Activity, 
  CheckCircle2, 
  Zap, 
  RotateCw, 
  X, 
  ScanEye,
  PhoneCall,
  AlertTriangle
} from 'lucide-react';
import { Language, PatientProfile, AnalysisResult } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { compressClientImage, CompressionResult } from '../utils/imageCompressor';

interface CaptureModuleProps {
  lang: Language;
  onAnalysisComplete: (result: AnalysisResult) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (val: boolean) => void;
  onEmergencyCall?: () => void;
}

export const CaptureModule: React.FC<CaptureModuleProps> = ({
  lang,
  onAnalysisComplete,
  isAnalyzing,
  setIsAnalyzing,
  onEmergencyCall,
}) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.es;

  // Image & Compression State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [compressionInfo, setCompressionInfo] = useState<CompressionResult | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  // Live Camera Viewfinder State
  const [isLiveCameraOpen, setIsLiveCameraOpen] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Patient Context State
  const [patientNotes, setPatientNotes] = useState('');
  const [painScore, setPainScore] = useState<number>(5);
  const [bodyLocation, setBodyLocation] = useState('Antebrazo / Brazo');
  const [ageGroup, setAgeGroup] = useState<'adult' | 'child' | 'infant' | 'senior'>('adult');
  const [timeElapsedHours, setTimeElapsedHours] = useState<number>(2);
  const [knownAllergies, setKnownAllergies] = useState('');

  // Sample lesion presets for quick testing/orientation
  const samplePresets = [
    { label: 'Araña Reclusa (Sospecha)', note: 'Picadura dolorosa en pierna hace 4 horas, centro violáceo.', location: 'Pierna / Muslo', pain: 7 },
    { label: 'Alacrán / Escorpión', note: 'Piquete con ardor intenso en el pie, entumecimiento local.', location: 'Pie / Tobillo', pain: 8 },
    { label: 'Avispa / Abeja', note: 'Picadura en el jardín, enrojecimiento y comezón moderada.', location: 'Mano / Dedo', pain: 4 },
    { label: 'Quemadura leve', note: 'Quemadura con agua caliente en antebrazo.', location: 'Antebrazo', pain: 5 },
  ];

  const commonLocations = [
    'Mano / Dedo',
    'Antebrazo / Brazo',
    'Pierna / Muslo',
    'Pie / Tobillo',
    'Cuello / Rostro',
    'Tórax / Espalda',
  ];

  // Camera start / stop functions
  const startCamera = async (facingMode: 'environment' | 'user') => {
    setCameraError(null);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsLiveCameraOpen(true);
    } catch (err: any) {
      console.warn('Camera access error:', err);
      setCameraError('No se pudo acceder a la cámara. Usa el botón de galería para subir la foto.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsLiveCameraOpen(false);
  };

  const switchCamera = () => {
    const next = cameraFacing === 'environment' ? 'user' : 'environment';
    setCameraFacing(next);
    startCamera(next);
  };

  const captureFrameFromLiveVideo = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCamera();

    await processImageFile(dataUrl);
  };

  // Process and Compress Image
  const processImageFile = async (fileOrDataUrl: File | string) => {
    setIsCompressing(true);
    try {
      const comp = await compressClientImage(fileOrDataUrl, 1280, 1280, 0.75);
      setCompressionInfo(comp);
      setSelectedImage(comp.dataUrl);
    } catch (err) {
      console.error('Image compression error:', err);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  // Trigger Analysis
  const handleAnalyze = async () => {
    if (!selectedImage && !patientNotes) {
      alert('Por favor toma una foto, sube una imagen o agrega una descripción de la lesión.');
      return;
    }

    setIsAnalyzing(true);

    const patientProfile: PatientProfile = {
      ageGroup,
      timeElapsedHours,
      painScore,
      knownAllergies,
      bodyLocation,
      feverReported: false,
      breathingDifficulty: false,
    };

    try {
      const response = await fetch('/api/analyze-injury', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: compressionInfo?.base64 || '',
          mimeType: compressionInfo?.mimeType || 'image/jpeg',
          notes: patientNotes,
          patientProfile,
          lang,
          compressedSizeKb: compressionInfo?.compressedSizeKb || 0,
          originalSizeKb: compressionInfo?.originalSizeKb || 0,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const data: AnalysisResult = await response.json();
      onAnalysisComplete({
        ...data,
        imageThumbnail: selectedImage || undefined,
        patientProfile,
      });
    } catch (err: any) {
      console.error('Analysis request error:', err);
      alert('Error en la comunicación con el servidor. Se cargará la guía clínica.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  return (
    <div id="capture-module-container" className="w-full max-w-xl mx-auto space-y-4">
      {/* High-Visibility Emergency SOS Bar */}
      {onEmergencyCall && (
        <div 
          id="direct-emergency-callout-banner"
          className="p-3.5 bg-gradient-to-r from-red-600 via-red-600 to-rose-700 text-white rounded-2xl shadow-md border border-red-500 flex items-center justify-between gap-3 animate-pulse-emergency"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-yellow-300 animate-bounce" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-black tracking-tight leading-tight">
                ¿Es una emergencia médica con riesgo vital?
              </h3>
              <p className="text-[10.5px] text-red-100 font-medium">
                Acceso directo a ambulancias (911 / 112 / 107) y protocolo de soporte vital
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onEmergencyCall}
            id="capture-screen-sos-btn"
            className="px-3.5 py-2 bg-white text-red-700 hover:bg-red-50 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-95 transition-all flex-shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>SOS Rápido</span>
          </button>
        </div>
      )}

      {/* Disclaimer Top Banner */}
      <div 
        id="medical-disclaimer-box"
        className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 flex items-start gap-2.5 text-xs text-emerald-950 shadow-2xs"
      >
        <Info className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed text-[11.5px] font-medium text-emerald-900">
          {t.disclaimerBanner}
        </p>
      </div>

      {/* Main Image Capture / Preview Card */}
      <div 
        id="image-capture-card"
        className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-lg bg-emerald-50 text-emerald-700">
              <ScanEye className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">
              {t.captureTitle}
            </h2>
          </div>
          {compressionInfo && (
            <span className="text-[10.5px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200 flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-600" />
              -{compressionInfo.savedPercentage}% datos
            </span>
          )}
        </div>

        {/* Live Camera Viewfinder Modal / Overlay */}
        {isLiveCameraOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-between p-4 backdrop-blur-md">
            <div className="w-full max-w-md flex items-center justify-between text-white z-10">
              <span className="text-xs font-bold tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20">
                Alinea la herida en el visor
              </span>
              <div className="flex gap-2">
                <button
                  onClick={switchCamera}
                  className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                  title="Cambiar cámara"
                >
                  <RotateCw className="w-5 h-5" />
                </button>
                <button
                  onClick={stopCamera}
                  className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video Canvas Viewport */}
            <div className="relative w-full max-w-md h-[65vh] rounded-2xl overflow-hidden bg-black border-2 border-emerald-400 flex items-center justify-center shadow-2xl">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {/* Target Grid Framing Guide */}
              <div className="absolute inset-8 border border-emerald-400/50 rounded-xl pointer-events-none flex items-center justify-center">
                <div className="w-14 h-14 border-2 border-emerald-400 rounded-full animate-ping" />
              </div>
            </div>

            {/* Shutter Button */}
            <div className="w-full flex justify-center pb-6">
              <button
                onClick={captureFrameFromLiveVideo}
                className="w-20 h-20 rounded-full border-4 border-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center shadow-xl active:scale-95 transition-transform cursor-pointer"
                title="Capturar foto"
              >
                <div className="w-14 h-14 rounded-full bg-white/30" />
              </button>
            </div>
          </div>
        )}

        {/* Image Display or Placeholder */}
        {selectedImage ? (
          <div className="relative rounded-xl overflow-hidden border border-emerald-200 bg-slate-50 group shadow-xs">
            <img
              src={selectedImage}
              alt="Lesión o herida para triaje"
              className="w-full max-h-64 object-contain mx-auto bg-slate-100"
            />
            {/* Compression summary overlay pill */}
            {compressionInfo && (
              <div className="absolute bottom-2 left-2 right-2 p-2 bg-white/95 backdrop-blur-md rounded-lg border border-emerald-200 flex items-center justify-between text-[11px] text-slate-700 shadow-sm">
                <div>
                  <span className="text-slate-500">{t.sizeBefore}</span>{' '}
                  <span className="font-semibold text-slate-700">{compressionInfo.originalSizeKb} KB</span>
                  {' ➔ '}
                  <span className="text-emerald-700 font-bold">{compressionInfo.compressedSizeKb} KB</span>
                </div>
                <div className="text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Listo
                </div>
              </div>
            )}

            <button
              onClick={() => {
                setSelectedImage(null);
                setCompressionInfo(null);
              }}
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-700 border border-slate-200 shadow-sm transition-colors cursor-pointer"
              title={t.btnRetake}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-emerald-200 hover:border-emerald-400 rounded-xl p-6 text-center bg-emerald-50/30 transition-colors">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100/70 border border-emerald-200 flex items-center justify-center mx-auto mb-3 text-emerald-700 shadow-2xs">
              <Camera className="w-7 h-7" />
            </div>
            <p className="text-xs text-slate-800 font-bold mb-1">
              {t.captureSubtitle}
            </p>
            <p className="text-[11.5px] text-slate-500 mb-4 font-medium">
              Enfoca con buena iluminación y a unos 10-15 cm de distancia
            </p>

            {/* Direct Mobile Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5 max-w-sm mx-auto">
              <button
                id="camera-open-trigger-btn"
                onClick={() => startCamera('environment')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-sm hover:shadow-md cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                {t.btnTakePhoto}
              </button>

              <label 
                htmlFor="file-upload-input"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold cursor-pointer transition-all active:scale-95 shadow-2xs"
              >
                <Upload className="w-4 h-4 text-emerald-700" />
                {t.btnUploadGallery}
                <input
                  id="file-upload-input"
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
              </label>
            </div>

            {cameraError && (
              <p className="mt-2.5 text-[11px] text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-200 font-medium">
                {cameraError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Patient & Injury Context Form */}
      <div 
        id="patient-context-form"
        className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3.5"
      >
        <div className="flex items-center gap-2 text-slate-900 text-xs font-black uppercase tracking-wider">
          <Activity className="w-4 h-4 text-emerald-600" />
          <span>Contexto del Paciente & Síntomas</span>
        </div>

        {/* Anatomical Zone Chips */}
        <div>
          <label className="block text-[11px] text-slate-600 mb-1.5 font-bold">
            Zona afectada del cuerpo:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {commonLocations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setBodyLocation(loc)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  bodyLocation === loc
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 border border-slate-200/80 hover:bg-emerald-50'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* Pain Scale Slider (0-10) */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-600 font-bold">{t.painLevelLabel}</span>
            <span className={`font-black font-mono px-2.5 py-0.5 rounded-md text-xs ${
              painScore >= 8 ? 'bg-red-100 text-red-800 border border-red-200' :
              painScore >= 5 ? 'bg-amber-100 text-amber-800 border border-amber-200' :
              'bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}>
              {painScore} / 10 {painScore >= 8 ? '🔥 Severo' : painScore >= 5 ? '⚡ Moderado' : '🌱 Leve'}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={painScore}
            onChange={(e) => setPainScore(Number(e.target.value))}
            className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </div>

        {/* Time Elapsed & Age Group Grid */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div>
            <label className="block text-[11px] text-slate-600 mb-1 font-bold">
              Tiempo transcurrido (horas):
            </label>
            <input
              type="number"
              min="0"
              max="168"
              value={timeElapsedHours}
              onChange={(e) => setTimeElapsedHours(Math.max(0, Number(e.target.value)))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none font-mono font-semibold"
            />
          </div>

          <div>
            <label className="block text-[11px] text-slate-600 mb-1 font-bold">
              {t.ageGroupLabel}
            </label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none font-semibold cursor-pointer"
            >
              <option value="adult">{t.ageAdult}</option>
              <option value="child">{t.ageChild}</option>
              <option value="infant">{t.ageInfant}</option>
              <option value="senior">{t.ageSenior}</option>
            </select>
          </div>
        </div>

        {/* Context / Symptom Notes */}
        <div>
          <label className="block text-[11px] text-slate-600 mb-1 font-bold">
            Detalles adicionales (sensaciones, animal visto, síntomas):
          </label>
          <textarea
            rows={2}
            value={patientNotes}
            onChange={(e) => setPatientNotes(e.target.value)}
            placeholder={t.addNotesPlaceholder}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:border-emerald-600 focus:bg-white focus:outline-none resize-none placeholder:text-slate-400 font-medium"
          />
        </div>

        {/* Quick Test Presets */}
        <div>
          <span className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
            Ejemplos de prueba rápida:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {samplePresets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPatientNotes(p.note);
                  setBodyLocation(p.location);
                  setPainScore(p.pain);
                }}
                className="text-[10px] bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold px-2 py-1 rounded-md border border-emerald-200 transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Trigger Action Button */}
      <button
        id="trigger-ai-analysis-btn"
        disabled={isAnalyzing || isCompressing}
        onClick={handleAnalyze}
        className={`w-full py-4 px-6 rounded-2xl font-black text-sm text-white flex items-center justify-center gap-2.5 shadow-md transition-all active:scale-98 cursor-pointer ${
          isAnalyzing || isCompressing
            ? 'bg-slate-300 cursor-not-allowed text-slate-500'
            : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20 hover:shadow-lg'
        }`}
      >
        {isAnalyzing ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin text-white" />
            <span>{t.analyzingText}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 text-emerald-200" />
            <span>{t.btnAnalyze}</span>
          </>
        )}
      </button>
    </div>
  );
};
