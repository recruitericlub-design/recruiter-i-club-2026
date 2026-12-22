'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Send, Bot, User, X, MessageSquare, Phone, Minimize2 } from 'lucide-react';
import QuotaBookingModal from './QuotaBookingModal';
import { sendSiteEvent } from './SiteAnalytics';
import { CONTACTS } from '@/lib/siteFacts';

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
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

// The chat never opens by itself and does not imitate a named employee.
// It is clearly labelled as an AI assistant and opens only on user action.
export default function FloatingLeadBar() {
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundMuted, setSoundMuted] = useState(() => typeof window !== 'undefined' && !!sessionStorage.getItem('riclub_sound_muted'));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const greeting = isRu
    ? 'Здравствуйте! Я AI-ассистент Recruiter I Club, не сотрудник компании. Подскажу по профессиям, странам и этапам оформления. Какая специальность нужна вашему предприятию и сколько людей?'
    : 'Вітаю! Я AI-асистент Recruiter I Club, не співробітник компанії. Підкажу щодо професій, країн та етапів оформлення. Яка спеціальність потрібна вашому підприємству і скільки людей?';
  const quickReplies = isRu
    ? ['Завод / Производство', 'Строительство', 'Склад / Агро', 'Рассчитать стоимость']
    : ['Завод / Виробництво', 'Будівництво', 'Склад / Агро', 'Розрахувати вартість'];
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: greeting, quickReplies },
  ]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  // While scrolling, the closed bot plaque collapses to a round icon so
  // it does not cover cards, dates and buttons in the content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || loading) return;
    const newMsgs: ChatMessage[] = [...messages, { role: 'user', content: textToSend }];
    setMessages(newMsgs);
    if (!queryText) setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          sessionId:
            typeof window !== 'undefined'
              ? stableSessionId()
              : undefined,
          history: newMsgs.slice(-8),
          locale: isRu ? 'ru' : 'uk',
          page: pathname || '',
        }),
      });
      const data = await res.json();
      playReplySoundOnce();
      setMessages([
        ...newMsgs,
        {
          role: 'assistant',
          content:
            data.reply ||
            (isRu
              ? 'Спасибо! Оставьте заявку через форму, и менеджер подготовит предварительный расчет по вашему запросу.'
              : 'Дякую! Залиште заявку через форму, і менеджер підготує попередній розрахунок за вашим запитом.'),
          quickReplies: data.quickReplies?.length ? data.quickReplies : undefined,
        },
      ]);
    } catch {
      setMessages([
        ...newMsgs,
        {
          role: 'assistant',
          content: isRu
            ? `Не удалось получить ответ. Позвоните нам: ${CONTACTS.phoneDisplay} или напишите на ${CONTACTS.email}.`
            : `Не вдалося отримати відповідь. Зателефонуйте нам: ${CONTACTS.phoneDisplay} або напишіть на ${CONTACTS.email}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (pathname?.startsWith('/portal')) return null;
  // Partner agency pages have their own form and audience. Employer chat
  // and estimate bar stay off them so the two funnels do not mix.
  if (pathname?.startsWith('/partners') || pathname?.startsWith('/ru/partneram')) return null;

  return (
    <>
      {/* Single unified mobile bottom action bar */}
      {!isOpen && !isModalOpen && (
        <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-2.5 py-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
          <div className="flex items-center gap-1.5 max-w-md mx-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 min-w-0 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] min-[375px]:text-xs px-2.5 py-2.5 shadow-sm transition cursor-pointer truncate"
            >
              {isRu ? 'Получить смету' : 'Отримати кошторис'}
            </button>
            <a
              href={CONTACTS.whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="inline-flex items-center justify-center gap-1 min-h-[44px] rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[11px] min-[375px]:text-xs px-2.5 min-[375px]:px-3 py-2.5 transition whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 min-[375px]:w-4 min-[375px]:h-4 text-emerald-700 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => {
                sendSiteEvent('chat_open', pathname || '/');
                setIsOpen(true);
              }}
              aria-label={isRu ? 'Открыть AI-ассистента' : 'Відкрити AI-асистента'}
              className="inline-flex items-center justify-center gap-1 min-h-[44px] rounded-xl bg-[#0b1324] hover:bg-slate-800 text-white border border-amber-500/40 font-bold text-[11px] min-[375px]:text-xs px-2.5 py-2.5 transition cursor-pointer shrink-0"
            >
              <Bot className="w-4 h-4 text-amber-400 shrink-0" />
              <span>AI</span>
            </button>
          </div>
        </div>
      )}

      {/* Desktop collapsed AI button & responsive open chat drawer */}
      <div className={`fixed z-50 ${isOpen ? 'inset-x-3 bottom-3 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[390px]' : 'hidden sm:block sm:bottom-5 sm:right-5 w-auto'} ${isModalOpen ? 'hidden' : ''}`}>
        {!isOpen && (
          <button
            onClick={() => {
              sendSiteEvent('chat_open', pathname || '/');
              setIsOpen(true);
            }}
            aria-label={isRu ? 'Открыть AI-ассистента' : 'Відкрити AI-асистента'}
            className={`ml-auto flex items-center rounded-full bg-[#0b1324] text-white border border-amber-500/50 shadow-2xl hover:border-amber-400 transition-all cursor-pointer ${scrolled ? "p-2" : "gap-3 p-2.5 pr-4"}`}
          >
            <span className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400 flex items-center justify-center text-amber-300">
              <Bot className="w-5 h-5" />
            </span>
            {!scrolled && (<span className="flex flex-col text-left">
              <span className="font-extrabold text-xs leading-tight">{isRu ? 'AI-ассистент' : 'AI-асистент'}</span>
              <span className="text-[10px] text-amber-300 leading-none mt-0.5">
                {isRu ? 'Задать вопрос' : 'Поставити запитання'}
              </span>
            </span>)}
          </button>
        )}

        {isOpen && (
          <div className="bg-[#0b1324] border border-amber-500/40 rounded-3xl shadow-2xl text-white overflow-hidden flex flex-col h-[530px] max-h-[82dvh] sm:max-h-[calc(100vh-2rem)]">
            <div className="px-4 py-3.5 bg-slate-950/95 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400 flex items-center justify-center text-amber-300">
                  <Bot className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-black text-xs">
                    {isRu ? 'AI-ассистент Recruiter I Club' : 'AI-асистент Recruiter I Club'}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {isRu
                      ? 'Автоматические ответы, условия подтверждает менеджер'
                      : 'Автоматичні відповіді, умови підтверджує менеджер'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => { const next = !soundMuted; setSoundMuted(next); if (next) sessionStorage.setItem('riclub_sound_muted', '1'); else sessionStorage.removeItem('riclub_sound_muted'); }}
                  aria-label={isRu ? 'Звук ответа: включить или выключить' : 'Звук відповіді: увімкнути або вимкнути'}
                  title={isRu ? 'Один мягкий сигнал при первом ответе. Нажмите, чтобы выключить звук.' : 'Один м’який сигнал при першій відповіді. Натисніть, щоб вимкнути звук.'}
                  className="px-2 py-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0"
                >
                  {soundMuted ? (isRu ? 'Звук выкл' : 'Звук вимк') : (isRu ? 'Звук вкл' : 'Звук увімк')}
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition cursor-pointer"
                >
                  {isRu ? 'Заявка' : 'Заявка'}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label={isRu ? 'Свернуть чат' : 'Згорнути чат'}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label={isRu ? 'Закрыть чат' : 'Закрити чат'}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#080d1a]/95">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex items-start gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.role === 'assistant' && (
                    <span className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed whitespace-pre-line shadow-md ${
                      m.role === 'user'
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'bg-slate-900 border border-white/10 text-slate-100'
                    }`}
                  >
                    {m.content}
                    {m.quickReplies && m.quickReplies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2.5 mt-2.5 border-t border-white/10">
                        {m.quickReplies.map((qr) => (
                          <button
                            key={qr}
                            onClick={() => handleSendMessage(qr)}
                            className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/30 text-[10px] font-bold transition cursor-pointer"
                          >
                            {qr}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {m.role === 'user' && (
                    <span className="w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 shrink-0 mt-1">
                      <User className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="text-xs text-slate-400 pl-8">
                  {isRu ? 'AI-ассистент готовит ответ...' : 'AI-асистент готує відповідь...'}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-slate-950 border-t border-white/10">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  aria-label={isRu ? 'Ваш вопрос' : 'Ваше запитання'}
                  placeholder={isRu ? 'Напишите вопрос...' : 'Напишіть запитання...'}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label={isRu ? 'Отправить' : 'Надіслати'}
                  className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition shadow-md disabled:opacity-40 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="flex items-center justify-between text-[11px] pt-2 px-1">
                <a href={CONTACTS.phoneHref} className="flex items-center gap-1.5 font-bold text-slate-200 hover:text-amber-300 transition">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  {CONTACTS.phoneDisplay}
                </a>
                <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-bold text-emerald-400 hover:underline">
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      <QuotaBookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} source="ai_chat" />
    </>
  );
}
