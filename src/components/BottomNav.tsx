import React from 'react';
import { 
  Scan, 
  Bot,
  History,
  Bug, 
  HeartHandshake, 
  Heart, 
  Shield 
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

export type ActiveTab = 'scanner' | 'history' | 'lifehelper' | 'fauna' | 'firstaid' | 'donations';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  lang: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  lang,
}) => {
  const t = (key: string) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS.es[key] || key;

  const tabs: { id: ActiveTab; label: string; icon: any; highlight?: boolean }[] = [
    { id: 'scanner', label: t('tabScanner'), icon: Scan },
    { id: 'history', label: t('tabHistory') || 'Historial', icon: History },
    { id: 'lifehelper', label: t('tabLifeHelper'), icon: Bot, highlight: true },
    { id: 'fauna', label: t('tabFauna'), icon: Bug },
    { id: 'firstaid', label: t('tabFirstAid'), icon: HeartHandshake },
    { id: 'donations', label: t('tabDonations'), icon: Heart },
  ];

  return (
    <nav 
      id="bottom-mobile-navbar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-emerald-100 px-1 py-1 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
    >
      <div className="max-w-xl mx-auto flex items-center justify-between">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all select-none flex-1 max-w-[62px] cursor-pointer ${
                isActive
                  ? 'text-emerald-700 font-bold scale-105'
                  : 'text-slate-500 hover:text-emerald-800 font-medium'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors relative ${
                isActive ? 'bg-emerald-100/80 text-emerald-700 shadow-2xs' : 'text-slate-500 hover:bg-slate-50'
              }`}>
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-emerald-700' : 'text-slate-500'}`} />
                {tab.highlight && !isActive && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </div>
              <span className="text-[8.5px] sm:text-[9.5px] tracking-tight truncate max-w-[56px] mt-0.5">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
