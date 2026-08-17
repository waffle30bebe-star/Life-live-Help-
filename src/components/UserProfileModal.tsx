import React, { useState } from 'react';
import { 
  X, 
  User as UserIcon, 
  Mail, 
  LogOut, 
  ShieldCheck, 
  FileHeart, 
  History, 
  PackageCheck, 
  HeartHandshake, 
  CloudCheck, 
  Calendar,
  Sparkles,
  Award
} from 'lucide-react';
import { User, signOut, auth } from '../lib/firebase';
import { Language } from '../types';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  lang: Language;
  onOpenMedicalId?: () => void;
  onOpenHistory?: () => void;
  historyCount?: number;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  lang,
  onOpenMedicalId,
  onOpenHistory,
  historyCount = 0,
}) => {
  const [loggingOut, setLoggingOut] = useState(false);

  if (!isOpen || !user) return null;

  const handleSignOut = async () => {
    try {
      setLoggingOut(true);
      await signOut(auth);
      onClose();
    } catch (err) {
      console.error('Error al cerrar sesión:', err);
    } finally {
      setLoggingOut(false);
    }
  };

  const creationDate = user.metadata.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : 'Reciente';

  return (
    <div 
      id="user-profile-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
    >
      <div 
        id="user-profile-modal-card"
        className="w-full max-w-md bg-white border border-emerald-100 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4 max-h-[92vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3.5 border-b border-emerald-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 font-black text-lg overflow-hidden shadow-xs">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt={user.displayName || 'Usuario'} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span>{(user.displayName || user.email || 'U')[0].toUpperCase()}</span>
              )}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 truncate max-w-[200px]">
                {user.displayName || 'Usuario Registrado'}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Cuenta Verificada</span>
              </div>
            </div>
          </div>
          <button
            id="close-profile-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Details & Sync Status */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
          {/* User Email Card */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
            <div className="flex items-center gap-2 text-slate-500 text-[11px] font-bold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              <span>Correo Electrónico Vinculado</span>
            </div>
            <p className="text-sm font-black text-slate-900 break-all select-all">
              {user.email || 'Sin correo asociado'}
            </p>
          </div>

          {/* Cloud Synchronization Badge */}
          <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-emerald-950">Sincronización en la Nube</h4>
                <p className="text-[10.5px] text-emerald-800">Historial y fichas seguras en Firebase</p>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-200 text-emerald-900">
              Activo
            </span>
          </div>

          {/* User Stats / Shortcuts */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Consultas Guardadas</span>
              <span className="text-lg font-black text-emerald-700">{historyCount}</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <span className="text-[10px] text-slate-500 font-bold block uppercase">Miembro Desde</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">{creationDate}</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-2 pt-1">
            {onOpenMedicalId && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMedicalId();
                }}
                className="w-full p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-2xl border border-emerald-200 text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <FileHeart className="w-4 h-4 text-emerald-700" />
                  <span>Configurar mi Ficha Médica ICE</span>
                </div>
                <span className="text-emerald-700">→</span>
              </button>
            )}

            {onOpenHistory && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHistory();
                }}
                className="w-full p-3 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-2xl border border-slate-200 text-xs font-bold flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <History className="w-4 h-4 text-slate-600" />
                  <span>Ver mi Historial de Primeros Auxilios</span>
                </div>
                <span className="text-slate-400">→</span>
              </button>
            )}
          </div>
        </div>

        {/* Sign Out Button in Footer */}
        <div className="pt-3 border-t border-slate-100 flex-shrink-0">
          <button
            type="button"
            id="sign-out-btn"
            onClick={handleSignOut}
            disabled={loggingOut}
            className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 text-red-600" />
            <span>{loggingOut ? 'Cerrando sesión...' : 'Cerrar Sesión'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
