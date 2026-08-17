import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  ShieldAlert, 
  Radio, 
  Play, 
  Square, 
  Sparkles,
  Zap,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { Language } from '../types';

interface RescueBeaconModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const RescueBeaconModal: React.FC<RescueBeaconModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [isSirenActive, setIsSirenActive] = useState(false);
  const [isStrobeActive, setIsStrobeActive] = useState(false);
  const [strobeColor, setStrobeColor] = useState<'white' | 'red' | 'sos'>('sos');
  const [strobeState, setStrobeState] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const sirenIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Siren Audio Engine
  useEffect(() => {
    if (isSirenActive) {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscRef.current = osc;
        gainRef.current = gain;

        // Siren sweep up and down
        let up = true;
        sirenIntervalRef.current = setInterval(() => {
          if (ctx.state === 'running' && oscRef.current) {
            const targetFreq = up ? 1200 : 500;
            oscRef.current.frequency.exponentialRampToValueAtTime(targetFreq, ctx.currentTime + 0.4);
            up = !up;
          }
        }, 450);
      } catch (err) {
        console.error('Audio beacon error', err);
      }
    } else {
      if (sirenIntervalRef.current) clearInterval(sirenIntervalRef.current);
      if (oscRef.current) {
        try {
          oscRef.current.stop();
          oscRef.current.disconnect();
        } catch {
          // ignore
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    }

    return () => {
      if (sirenIntervalRef.current) clearInterval(sirenIntervalRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, [isSirenActive]);

  // Optical Strobe Engine
  useEffect(() => {
    let strobeTimer: NodeJS.Timeout | null = null;

    if (isStrobeActive) {
      if (strobeColor === 'sos') {
        // Morse SOS: ... --- ...
        // Sequence of intervals in ms
        const morseSequence = [
          150, 100, 150, 100, 150, 300, // S
          400, 150, 400, 150, 400, 300, // O
          150, 100, 150, 100, 150, 800  // S + pause
        ];
        let seqIndex = 0;

        const runMorseStep = () => {
          setStrobeState(seqIndex % 2 === 0);
          const delay = morseSequence[seqIndex];
          seqIndex = (seqIndex + 1) % morseSequence.length;
          strobeTimer = setTimeout(runMorseStep, delay);
        };

        runMorseStep();
      } else {
        // Fast pulse (10 Hz strobe)
        strobeTimer = setInterval(() => {
          setStrobeState((prev) => !prev);
        }, 100);
      }
    } else {
      setStrobeState(false);
    }

    return () => {
      if (strobeTimer) clearTimeout(strobeTimer);
    };
  }, [isStrobeActive, strobeColor]);

  if (!isOpen) return null;

  const handleStopAll = () => {
    setIsSirenActive(false);
    setIsStrobeActive(false);
  };

  return (
    <div 
      id="rescue-beacon-modal-backdrop"
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 transition-colors duration-100 ${
        isStrobeActive && strobeState
          ? strobeColor === 'red' ? 'bg-red-600' : 'bg-white'
          : 'bg-slate-900/80 backdrop-blur-xs'
      }`}
    >
      <div 
        id="rescue-beacon-card"
        className="w-full max-w-lg bg-slate-900 border border-slate-700 text-white rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-400 shadow-2xs">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-wider">
                Baliza de Rescate & Sirena SOS
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Alerta acústica de alta potencia y destellos ópticos Morse para búsqueda nocturna
              </p>
            </div>
          </div>
          <button
            id="close-beacon-modal-btn"
            onClick={() => {
              handleStopAll();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Audio Siren Block */}
          <div className="p-4 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-red-400" />
                <span className="text-xs font-black uppercase text-slate-200">
                  Sirena Acústica de Localización
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black ${isSirenActive ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-700 text-slate-400'}`}>
                {isSirenActive ? 'SONANDO' : 'INACTIVA'}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-snug">
              Emite un tono modulado continuo de alta penetración para que cuadrillas de rescate localicen tu posición en escombros, niebla o bosque.
            </p>

            <button
              type="button"
              onClick={() => setIsSirenActive(!isSirenActive)}
              className={`w-full py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                isSirenActive
                  ? 'bg-slate-700 hover:bg-slate-600 text-white'
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
            >
              {isSirenActive ? (
                <>
                  <Square className="w-4 h-4" />
                  <span>Silenciar Sirena</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Activar Sirena SOS Acústica</span>
                </>
              )}
            </button>
          </div>

          {/* Optical Strobe Flash Block */}
          <div className="p-4 bg-slate-800/80 border border-slate-700 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-black uppercase text-slate-200">
                  Destellos Ópticos de Pantalla
                </span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black ${isStrobeActive ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-700 text-slate-400'}`}>
                {isStrobeActive ? 'DESTELLANDO' : 'INACTIVO'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setStrobeColor('sos')}
                className={`p-2 rounded-xl text-xs font-bold transition-all border ${
                  strobeColor === 'sos' ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                Código Morse SOS
              </button>
              <button
                type="button"
                onClick={() => setStrobeColor('white')}
                className={`p-2 rounded-xl text-xs font-bold transition-all border ${
                  strobeColor === 'white' ? 'bg-slate-100/20 border-white text-white' : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                Destello Blanco
              </button>
              <button
                type="button"
                onClick={() => setStrobeColor('red')}
                className={`p-2 rounded-xl text-xs font-bold transition-all border ${
                  strobeColor === 'red' ? 'bg-red-500/20 border-red-500 text-red-300' : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                Destello Rojo
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsStrobeActive(!isStrobeActive)}
              className={`w-full py-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                isStrobeActive
                  ? 'bg-slate-700 hover:bg-slate-600 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
              }`}
            >
              {isStrobeActive ? (
                <>
                  <Square className="w-4 h-4" />
                  <span>Apagar Destellos</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Iniciar Baliza Visual</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between flex-shrink-0">
          <span className="text-[11px] text-slate-400 font-medium">
            ⚠️ Ajusta el brillo de tu pantalla al 100% para máxima visibilidad.
          </span>
          <button
            type="button"
            onClick={() => {
              handleStopAll();
              onClose();
            }}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Detener & Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
