import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  ShieldAlert, 
  Sparkles, 
  HeartPulse, 
  Trash2, 
  ArrowRight, 
  Activity, 
  AlertTriangle, 
  Stethoscope,
  PanelLeft,
  PanelLeftClose,
  Search,
  Plus,
  MessageSquare,
  Image,
  BookOpen,
  Folder,
  Layers,
  Building2,
  Volume2,
  PackageCheck,
  X,
  Clock,
  ChevronRight,
  User,
  ShieldCheck,
  Check
} from 'lucide-react';
import { Language, LifeHelperMessage, ChatSession } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface LifeHelperChatProps {
  language: Language;
  onEmergencyCall: () => void;
  onConsultationComplete?: (query: string, reply: string) => void;
  onNavigateToScan?: () => void;
  onNavigateToFauna?: () => void;
  onOpenHospitals?: () => void;
  onOpenAudioGuide?: () => void;
  onOpenFirstAidKit?: () => void;
}

const SESSIONS_STORAGE_KEY = 'life_live_help_chat_sessions_v2';
const ACTIVE_SESSION_KEY = 'life_live_help_active_session_id_v2';

export const LifeHelperChat: React.FC<LifeHelperChatProps> = ({ 
  language, 
  onEmergencyCall,
  onConsultationComplete,
  onNavigateToScan,
  onNavigateToFauna,
  onOpenHospitals,
  onOpenAudioGuide,
  onOpenFirstAidKit
}) => {
  const t = (key: string) => TRANSLATIONS[language]?.[key] || TRANSLATIONS.es[key] || key;

  // Initial welcome message factory
  const createWelcomeMessage = (): LifeHelperMessage => ({
    id: `msg_welcome_${Date.now()}`,
    role: 'assistant',
    content: t('lifeHelperWelcome'),
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    engine: 'Life Helper AI'
  });

  // Initial session factory
  const createNewSession = (initialTitle = 'Nueva consulta de salud'): ChatSession => ({
    id: `session_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: initialTitle,
    createdAt: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    updatedAt: new Date().toISOString(),
    messages: [createWelcomeMessage()]
  });

  // Sessions state
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem(SESSIONS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load chat sessions', e);
    }
    return [createNewSession('Consulta inicial')];
  });

  // Active session ID
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const savedActive = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (savedActive && sessions.some(s => s.id === savedActive)) {
      return savedActive;
    }
    return sessions[0]?.id || '';
  });

  // UI state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Active Session Object
  const currentSession = sessions.find(s => s.id === activeSessionId) || sessions[0] || createNewSession();

  // Save sessions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
    } catch (e) {
      console.error('Failed to persist sessions', e);
    }
  }, [sessions]);

  // Save active session ID
  useEffect(() => {
    if (activeSessionId) {
      localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
    }
  }, [activeSessionId]);

  // Scroll to bottom on message updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentSession.messages, isLoading]);

  // Handler: Start New Chat
  const handleStartNewChat = () => {
    const newSession = createNewSession();
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setInputQuery('');
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  // Handler: Switch Session
  const handleSelectSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  // Handler: Delete Session
  const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (sessions.length <= 1) {
      // If only one, reset it to a fresh session
      const fresh = createNewSession('Consulta inicial');
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
      return;
    }

    const filtered = sessions.filter(s => s.id !== sessionId);
    setSessions(filtered);
    if (activeSessionId === sessionId) {
      setActiveSessionId(filtered[0].id);
    }
  };

  // Handler: Send Message
  const handleSendMessage = async (queryToSend?: string) => {
    const messageText = (queryToSend || inputQuery).trim();
    if (!messageText || isLoading) return;

    const userMessage: LifeHelperMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update active session messages & auto-generate title if default
    setSessions(prev => prev.map(session => {
      if (session.id === currentSession.id) {
        let updatedTitle = session.title;
        // Auto title from first user query if still generic
        if (session.title === 'Nueva consulta de salud' || session.title === 'Consulta inicial') {
          updatedTitle = messageText.length > 28 ? messageText.substring(0, 28) + '...' : messageText;
        }
        return {
          ...session,
          title: updatedTitle,
          updatedAt: new Date().toISOString(),
          messages: [...session.messages, userMessage]
        };
      }
      return session;
    }));

    if (!queryToSend) setInputQuery('');
    setIsLoading(true);

    try {
      // Build conversation payload for backend
      const conversationHistory = [...currentSession.messages, userMessage].slice(-8).map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/life-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: messageText,
          language,
          conversationHistory
        })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        const assistantMessage: LifeHelperMessage = {
          id: `ai_${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isEmergencyAlert: data.isEmergencyAlert,
          engine: data.modelUsed || 'OpenRouter AI'
        };

        setSessions(prev => prev.map(session => {
          if (session.id === currentSession.id) {
            return {
              ...session,
              updatedAt: new Date().toISOString(),
              messages: [...session.messages, assistantMessage]
            };
          }
          return session;
        }));

        if (onConsultationComplete) {
          onConsultationComplete(messageText, data.reply);
        }
      } else {
        const errorMessage: LifeHelperMessage = {
          id: `ai_err_${Date.now()}`,
          role: 'assistant',
          content: data.error || 'No se pudo obtener respuesta del asistente. Por favor intente de nuevo.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          engine: 'Sistema'
        };
        setSessions(prev => prev.map(session => {
          if (session.id === currentSession.id) {
            return {
              ...session,
              messages: [...session.messages, errorMessage]
            };
          }
          return session;
        }));
      }
    } catch (error) {
      console.error('Error contacting Life Helper:', error);
      const fallbackMsg: LifeHelperMessage = {
        id: `ai_err_${Date.now()}`,
        role: 'assistant',
        content: 'Error de conexión con el servidor. Si está ante una urgencia vital, por favor llame inmediatamente a emergencias (SOS).',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isEmergencyAlert: true,
        engine: 'Protocolo de Emergencia'
      };
      setSessions(prev => prev.map(session => {
        if (session.id === currentSession.id) {
          return {
            ...session,
            messages: [...session.messages, fallbackMsg]
          };
        }
        return session;
      }));
    } finally {
      setIsLoading(false);
    }
  };

  // Sample prompt chips
  const samplePrompts = [
    t('lifeHelperPrompt1'),
    t('lifeHelperPrompt2'),
    t('lifeHelperPrompt3'),
    t('lifeHelperPrompt4')
  ];

  // Filtered Sessions for Search
  const filteredSessions = sessions.filter(s => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return s.title.toLowerCase().includes(q) || s.messages.some(m => m.content.toLowerCase().includes(q));
  });

  return (
    <div id="life_helper_container" className="flex h-full min-h-[580px] bg-white rounded-3xl border border-emerald-100 shadow-md text-slate-800 overflow-hidden relative">
      
      {/* ------------------------------------------------------------- */}
      {/* SIDEBAR DRAWER (ChatGPT Style Navigation & History)           */}
      {/* ------------------------------------------------------------- */}
      
      {/* Backdrop for Mobile */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 md:hidden animate-fade-in"
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        id="life_helper_sidebar"
        className={`
          fixed md:relative top-0 bottom-0 left-0 z-40 md:z-auto
          w-72 sm:w-80 bg-slate-50 border-r border-slate-200/90
          flex flex-col justify-between
          transition-transform duration-300 ease-in-out
          h-full
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:flex'}
          ${!isSidebarOpen ? 'md:hidden' : 'md:flex'}
        `}
      >
        {/* Top Header & Search in Sidebar */}
        <div className="p-3.5 border-b border-slate-200/80 bg-white/70 backdrop-blur-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-2xs">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-black text-slate-900 text-base tracking-tight">
                Life Helper
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsSearching(!isSearching)}
                className={`p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer ${
                  isSearching ? 'bg-emerald-100 text-emerald-800' : ''
                }`}
                title="Buscar en conversaciones"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Ocultar barra lateral"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search Bar Input */}
          {isSearching && (
            <div className="relative animate-fade-in">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar conversación..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white"
                autoFocus
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Sidebar Sections & Navigation Items (ChatGPT Style) */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          
          {/* Quick Hub Shortcuts */}
          <div className="space-y-1">
            {onNavigateToScan && (
              <button
                type="button"
                onClick={() => {
                  onNavigateToScan();
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/80 transition-colors flex items-center gap-2.5 text-left cursor-pointer"
              >
                <Image className="w-4 h-4 text-emerald-600" />
                <span>Imágenes & Triaje Visual</span>
              </button>
            )}

            {onNavigateToFauna && (
              <button
                type="button"
                onClick={() => {
                  onNavigateToFauna();
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/80 transition-colors flex items-center gap-2.5 text-left cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-teal-600" />
                <span>Biblioteca & Protocolos</span>
              </button>
            )}

            {onOpenFirstAidKit && (
              <button
                type="button"
                onClick={() => {
                  onOpenFirstAidKit();
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/80 transition-colors flex items-center gap-2.5 text-left cursor-pointer"
              >
                <PackageCheck className="w-4 h-4 text-teal-700" />
                <span>Botiquín de Rescate</span>
              </button>
            )}

            {onOpenHospitals && (
              <button
                type="button"
                onClick={() => {
                  onOpenHospitals();
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/80 transition-colors flex items-center gap-2.5 text-left cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-red-600" />
                <span>Urgencias & Hospitales</span>
              </button>
            )}

            {onOpenAudioGuide && (
              <button
                type="button"
                onClick={() => {
                  onOpenAudioGuide();
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/80 transition-colors flex items-center gap-2.5 text-left cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-purple-600" />
                <span>Audio Guía & RCP</span>
              </button>
            )}
          </div>

          <div className="h-px bg-slate-200" />

          {/* "Recientes" (History List) */}
          <div className="space-y-1">
            <div className="px-3 pb-1 flex items-center justify-between text-[11px] font-black text-slate-400 uppercase tracking-wider">
              <span>Recientes</span>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded-full">
                {filteredSessions.length}
              </span>
            </div>

            {filteredSessions.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400 font-medium">
                No se encontraron conversaciones.
              </div>
            ) : (
              <div className="space-y-1">
                {filteredSessions.map((session) => {
                  const isActive = session.id === currentSession.id;
                  return (
                    <div
                      key={session.id}
                      onClick={() => handleSelectSession(session.id)}
                      className={`group px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        isActive 
                          ? 'bg-emerald-100/90 text-emerald-950 shadow-2xs border border-emerald-300/80' 
                          : 'text-slate-700 hover:bg-slate-200/60 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <MessageSquare className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-emerald-700' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        <span className="truncate text-left text-xs font-semibold">
                          {session.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 flex-shrink-0" />
                        )}
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSession(session.id, e)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Eliminar conversación"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Action: "+ Chat" Button & User Status */}
        <div className="p-3 border-t border-slate-200 bg-white/70 backdrop-blur-sm space-y-2.5">
          <button
            id="btn_sidebar_new_chat"
            type="button"
            onClick={handleStartNewChat}
            className="w-full py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Chat</span>
          </button>

          <div className="flex items-center justify-between px-2 pt-1 text-[11px] text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-black text-[10px] flex items-center justify-center">
                LH
              </div>
              <span className="font-bold text-slate-700">100% On-Device</span>
            </div>
            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
              Privado
            </span>
          </div>
        </div>
      </aside>

      {/* ------------------------------------------------------------- */}
      {/* MAIN CHAT CONVERSATION AREA                                   */}
      {/* ------------------------------------------------------------- */}
      <main className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* Main Chat Top Bar */}
        <header className="p-3.5 bg-white border-b border-emerald-100 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              id="btn_toggle_chat_sidebar"
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-emerald-50 border border-slate-200 transition-colors cursor-pointer"
              title="Abrir historial de conversaciones"
            >
              <PanelLeft className="w-4 h-4 text-emerald-700" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-black text-sm sm:text-base text-slate-900 truncate">
                  {currentSession.title}
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
                  Salud & Triaje IA
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                {currentSession.createdAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleStartNewChat}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs cursor-pointer"
              title="Iniciar nueva consulta"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-700" />
              <span className="hidden sm:inline">Nuevo Chat</span>
            </button>

            <button
              id="btn_clear_chat"
              onClick={() => {
                if (window.confirm('¿Deseas reiniciar esta conversación?')) {
                  const resetMessages = [createWelcomeMessage()];
                  setSessions(prev => prev.map(s => s.id === currentSession.id ? { ...s, messages: resetMessages } : s));
                }
              }}
              title="Reiniciar chat actual"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-emerald-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Health Constraint Notice */}
        <div className="px-4 py-2 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-950">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="text-[11px] leading-tight font-semibold">
              {t('lifeHelperHealthOnlyNotice')}
            </span>
          </div>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded-md hidden sm:inline">
            OMS / AHA
          </span>
        </div>

        {/* Messages Scroll Area */}
        <div id="life_helper_messages" className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f8faf8] min-h-[360px]">
          {currentSession.messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] sm:max-w-[82%] rounded-2xl p-3.5 shadow-2xs text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-emerald-600 text-white rounded-tr-none shadow-xs font-medium'
                      : msg.isEmergencyAlert
                      ? 'bg-red-50 border border-red-200 text-red-950 rounded-tl-none font-medium'
                      : 'bg-white border border-emerald-100 text-slate-800 rounded-tl-none font-medium shadow-2xs'
                  }`}
                >
                  {/* Emergency banner inside message if flagged */}
                  {!isUser && msg.isEmergencyAlert && (
                    <div className="mb-2.5 pb-2 border-b border-red-200 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-red-700 uppercase tracking-wider">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Alerta de Emergencia
                      </span>
                      <button
                        onClick={onEmergencyCall}
                        className="px-2.5 py-0.5 rounded-md bg-red-600 text-white font-bold text-[11px] hover:bg-red-700 transition-colors shadow-2xs cursor-pointer"
                      >
                        SOS 911
                      </button>
                    </div>
                  )}

                  {/* Message Body */}
                  <div className="space-y-1">
                    {msg.content}
                  </div>

                  {/* Footer info & Engine badge */}
                  <div className={`mt-2 pt-1.5 flex items-center justify-between text-[10px] border-t ${
                    isUser ? 'text-emerald-100 border-emerald-500/40' : 'text-slate-400 border-slate-100'
                  }`}>
                    <span>{msg.timestamp}</span>
                    {!isUser && msg.engine && (
                      <span className="flex items-center gap-1 font-mono text-[9.5px] font-bold text-emerald-700">
                        <Activity className="w-2.5 h-2.5" />
                        {msg.engine}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Loading Bubble */}
          {isLoading && (
            <div className="flex items-start gap-2">
              <div className="p-3.5 rounded-2xl rounded-tl-none bg-white border border-emerald-100 text-slate-600 text-xs flex items-center gap-2 shadow-2xs font-medium">
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span className="italic">{t('lifeHelperThinking')}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Fast Prompts (if chat is short) */}
        {currentSession.messages.length <= 2 && (
          <div id="life_helper_suggestions" className="px-4 py-2.5 bg-emerald-50/40 border-t border-emerald-100">
            <p className="text-[11px] font-bold text-emerald-900 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              Consultas frecuentes de salud & primeros auxilios:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="text-left text-xs px-2.5 py-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-emerald-200 text-slate-700 hover:text-emerald-900 transition-colors flex items-center gap-1 group font-medium shadow-2xs cursor-pointer"
                >
                  <span>{prompt}</span>
                  <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form Bar */}
        <footer id="life_helper_input_bar" className="p-3 bg-white border-t border-emerald-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <div className="relative flex-1">
              <input
                id="input_life_helper_query"
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={t('lifeHelperPlaceholder')}
                disabled={isLoading}
                className="w-full px-3.5 py-2.5 bg-emerald-50/30 border border-emerald-200 focus:border-emerald-600 focus:bg-white focus:ring-1 focus:ring-emerald-600 rounded-xl text-sm text-slate-900 placeholder-slate-400 outline-none transition-all pr-10 font-medium"
              />
              <HeartPulse className="w-4 h-4 text-emerald-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              id="btn_send_life_helper"
              type="submit"
              disabled={!inputQuery.trim() || isLoading}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm flex items-center gap-1.5 shadow-sm transition-all shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t('lifeHelperSend')}</span>
            </button>
          </form>

          <p className="text-[10.5px] text-center text-slate-500 mt-1.5 font-medium">
            {t('lifeHelperNonHealthNotice')}
          </p>
        </footer>
      </main>
    </div>
  );
};
