'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, Zap } from 'lucide-react';
import QuotaBookingModal from './QuotaBookingModal';
import { usePathname } from 'next/navigation';

interface Message {
  role: 'assistant' | 'user';
  content: string;
  modelUsed?: string;
  quickReplies?: string[];
}


function stableSessionId() {
  let id = sessionStorage.getItem('riclub_portal_session_id');
  if (!id) { id = 'portal_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); sessionStorage.setItem('riclub_portal_session_id', id); }
  return id;
}
function playReplySoundOnce() {
  // One soft WhatsApp signal per session, only after the visitor interacted,
  // never while the lead form is open, and never if sound was muted.
  try {
    if (sessionStorage.getItem('riclub_sound_played') || sessionStorage.getItem('riclub_sound_muted')) return;
    if ((window as unknown as { __riclubLeadFormOpen?: boolean }).__riclubLeadFormOpen) return;
    sessionStorage.setItem('riclub_sound_played', '1');
    const snd = new Audio('/audio/whatsapp_notification.mp3');
    snd.volume = 0.5;
    snd.play().catch(() => {});
  } catch { /* sound is optional */ }
}

export default function AiConsultantWidget() {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: isRu ? 'Здравствуйте! Я AI-ассистент Recruiter I Club, не сотрудник компании. Подскажу по профессиям, странам и этапам оформления. Какая специальность нужна вашему предприятию и сколько людей?' : 'Вітаю! Я AI-асистент Recruiter I Club, не співробітник компанії. Підкажу щодо професій, країн та етапів оформлення. Яка спеціальність потрібна вашому підприємству і скільки людей?',
      
      quickReplies: isRu ? ['Завод / Производство', 'Строительство', 'Склад / Агро'] : ['🏭 Завод / Виробництво', '🏗 Будівництво', '🌾 Склад / Агро']
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [soundMuted, setSoundMuted] = useState(() => typeof window !== 'undefined' && !!sessionStorage.getItem('riclub_sound_muted'));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentModel, setCurrentModel] = useState('Gemini 2.5 Flash');
  const messagesEndRef = useRef<HTMLDivElement>(null);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          sessionId: typeof window !== 'undefined' ? (stableSessionId()) : undefined,
          history: newMessages.slice(-10),
          locale: isRu ? 'ru' : 'uk',
          page: pathname || '',
        })
      });

      const data = await res.json();
      if (data.reply) {
        playReplySoundOnce();

        setMessages([
          ...newMessages,
          { role: 'assistant', content: data.reply, modelUsed: data.modelUsed, quickReplies: data.quickReplies }
        ]);
        if (data.modelUsed) setCurrentModel(data.modelUsed);
      } else {
        setMessages([
          ...newMessages,
          { role: 'assistant', content: isRu ? 'Извините, возникла ошибка при обработке. Попробуйте еще раз.' : 'Вибачте, виникла помилка під час обробки. Спробуйте ще раз.', modelUsed: 'Failover Engine' }
        ]);
      }
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: isRu ? 'Сетевая ошибка связи с AI-сервером. Обратитесь к дежурному консультанту по телефону.' : 'Мережева помилка зв\'язку з AI-сервером. Зверніться до чергового консультанта телефоном.', modelUsed: 'Offline Engine' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = isRu ? [
    'Рассчитать предварительную стоимость',
    'Какие сроки приезда из Индии и Узбекистана?',
    'Какие условия замены, если работник не подойдет?',
    'Как устроен приезд через Молдову?'
  ] : [
    'Розрахувати попередню вартість',
    'Які строки приїзду з Індії та Узбекистану?',
    'Які умови заміни, якщо працівник не підійде?',
    'Як влаштований приїзд через Молдову?'
  ];
  void quickPrompts;

  return (
    <div className="w-full rounded-2xl bg-[#090e18] border border-amber-500/25 shadow-2xl shadow-black/60 overflow-hidden flex flex-col h-[580px]">
      {/* Top Header of AI Terminal */}
      <div className="px-5 py-3.5 bg-slate-950/80 border-b border-white/[0.08] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-sm">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-wide">
                {isRu ? 'AI-ассистент Recruiter I Club' : 'AI-асистент Recruiter I Club'}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <span>{isRu ? 'Автоматические ответы, условия подтверждает менеджер' : 'Автоматичні відповіді, умови підтверджує менеджер'}</span>
              <span className="font-mono text-amber-400/90 font-medium">
                {currentModel}
              </span>
            </div>
          </div>
        </div>

        {/* API Key configuration toggle & Quota Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => { const next = !soundMuted; setSoundMuted(next); if (next) sessionStorage.setItem('riclub_sound_muted', '1'); else sessionStorage.removeItem('riclub_sound_muted'); }}
            aria-label={isRu ? 'Звук ответа: включить или выключить' : 'Звук відповіді: увімкнути або вимкнути'}
            title={isRu ? 'Один мягкий сигнал при первом ответе. Нажмите, чтобы выключить звук.' : 'Один м’який сигнал при першій відповіді. Натисніть, щоб вимкнути звук.'}
            className="px-2 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 text-[11px] font-bold transition whitespace-nowrap shrink-0"
          >
            {soundMuted ? (isRu ? 'Звук выкл' : 'Звук вимк') : (isRu ? 'Звук вкл' : 'Звук увімк')}
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-amber-500/20"
          >
            <Zap className="w-3 h-3" />
            <span>{isRu ? 'Заявка' : 'Заявка'}</span>
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 ${
              m.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {m.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-amber-500 text-slate-950 font-medium ml-auto'
                  : 'bg-slate-900/90 border border-white/[0.08] text-slate-200 shadow-sm'
              }`}
            >
              {m.content}
              {m.modelUsed && m.role === 'assistant' && (
                <div className="mt-2.5 pt-2 border-t border-white/[0.06] text-[10px] text-slate-400 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-amber-400/80">
                    <Sparkles className="w-3 h-3" />
                    {isRu ? 'AI-ответ' : 'AI-відповідь'}
                  </span>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="underline hover:text-amber-300 font-semibold"
                  >
                    {isRu ? 'Отправить заявку' : 'Надіслати заявку'}
                  </button>
                </div>
              )}
            </div>
            {m.role === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-slate-900 border border-white/10 text-xs text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:0.4s]"></span>
              <span className="ml-1">{isRu ? 'AI-ассистент готовит ответ...' : 'AI-асистент готує відповідь...'}</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Field */}
      <div className="p-3 bg-slate-950 border-t border-white/[0.08]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder={isRu ? 'Задайте вопрос о персонале, ценах, разрешении или сроках...' : 'Задайте питання про персонал, ціни, дозвіл чи строки...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold disabled:opacity-40 transition-colors shadow-md shadow-amber-500/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      <QuotaBookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
