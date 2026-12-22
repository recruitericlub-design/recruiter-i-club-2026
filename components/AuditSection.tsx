'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, CheckCircle2 } from 'lucide-react';
import { CONTACTS } from '@/lib/siteFacts';

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none';
const labelClass = 'block text-xs font-bold text-slate-700 mb-1';

export default function AuditSection({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const isRu = locale === 'ru';
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    headcount: '',
    phone: '',
    company: '',
    city: '',
    desiredStart: '',
    preferredContact: 'whatsapp',
    email: '',
    consent: false,
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [error, setError] = useState('');
  const set = (patch: Partial<typeof formData>) => setFormData((p) => ({ ...p, ...patch }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (!formData.company.trim() || !formData.specialization.trim() || !formData.headcount.trim() || !formData.name.trim() || !formData.phone.trim()) {
      setError(
        isRu
          ? 'Заполните обязательные поля: предприятие, профессия, количество работников, имя и телефон.'
          : 'Заповніть обов’язкові поля: підприємство, професія, кількість працівників, ім’я та телефон.'
      );
      return;
    }
    if (!formData.consent) {
      setError(isRu ? 'Подтвердите согласие на обработку данных.' : 'Підтвердьте згоду на обробку даних.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: isRu ? 'homepage_audit_section_ru' : 'homepage_audit_section_uk',
          workersNeeded: formData.headcount,
          industry: formData.specialization,
          profession: formData.specialization,
          messenger: formData.preferredContact,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('lead failed');
      setSubmitted(true);
    } catch {
      setError(
        isRu
          ? `Не удалось отправить заявку. Позвоните нам: ${CONTACTS.phoneDisplay} или напишите на ${CONTACTS.email}.`
          : `Не вдалося надіслати заявку. Зателефонуйте нам: ${CONTACTS.phoneDisplay} або напишіть на ${CONTACTS.email}.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="audit" className="scroll-mt-28 py-20 bg-warm-paper">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto tactile-card rounded-3xl p-8 sm:p-12 border-2 border-slate-300 shadow-2xl bg-white">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block rounded-full uppercase tracking-wide bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-4 py-1.5 mb-3">
              {isRu ? 'Аудит запроса и смета' : 'Аудит запиту та кошторис'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              {isRu ? 'Расскажите, кого не хватает предприятию' : 'Розкажіть, кого бракує підприємству'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isRu
                ? 'Проверим наличие кандидатов по вашей профессии и подготовим предварительный расчет с составом расходов и сроками по стране.'
                : 'Перевіримо наявність кандидатів за вашою професією і підготуємо попередній розрахунок зі складом витрат та строками за країною.'}
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-xl font-black text-emerald-950">
                {isRu ? 'Заявка принята' : 'Заявку прийнято'}
              </h3>
              <p className="text-sm text-emerald-800 max-w-md mx-auto">
                {isRu
                  ? 'Менеджер свяжется с вами выбранным способом, уточнит задачу и подготовит предварительный расчет.'
                  : 'Менеджер зв’яжеться з вами обраним способом, уточнить задачу і підготує попередній розрахунок.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 max-w-xl mx-auto">
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => set({ website: e.target.value })}
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className={labelClass}>{isRu ? 'Название предприятия *' : 'Назва підприємства *'}</label>
                  <input type="text" aria-invalid={attemptedSubmit && !formData.company.trim()} value={formData.company} onChange={(e) => set({ company: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Профессия или сфера *' : 'Професія або сфера *'}</label>
                  <input
                    type="text"
                    aria-invalid={attemptedSubmit && !formData.specialization.trim()}
                    value={formData.specialization}
                    onChange={(e) => set({ specialization: e.target.value })}
                    placeholder={isRu ? 'Например: сварщики, склад, теплицы' : 'Наприклад: зварювальники, склад, теплиці'}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Количество работников *' : 'Кількість працівників *'}</label>
                  <select aria-invalid={attemptedSubmit && !formData.headcount.trim()} value={formData.headcount} onChange={(e) => set({ headcount: e.target.value })} className={inputClass}>
                    <option value="">{isRu ? 'Выберите количество' : 'Оберіть кількість'}</option>
                    <option value="3-5">3–5</option>
                    <option value="6-10">6–10</option>
                    <option value="11-25">11–25</option>
                    <option value="26-50">26–50</option>
                    <option value="51+">51+</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Ваше имя *' : 'Ваше ім’я *'}</label>
                  <input type="text" aria-invalid={attemptedSubmit && !formData.name.trim()} value={formData.name} onChange={(e) => set({ name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Телефон *' : 'Телефон *'}</label>
                  <input type="tel" aria-invalid={attemptedSubmit && !formData.phone.trim()} placeholder="+380 ..." value={formData.phone} onChange={(e) => set({ phone: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Город предприятия' : 'Місто підприємства'}</label>
                  <input type="text" value={formData.city} onChange={(e) => set({ city: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Желаемая дата выхода' : 'Бажана дата виходу'}</label>
                  <input type="date" value={formData.desiredStart} onChange={(e) => set({ desiredStart: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Удобный способ связи' : 'Зручний спосіб зв’язку'}</label>
                  <select value={formData.preferredContact} onChange={(e) => set({ preferredContact: e.target.value })} className={inputClass}>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="telegram">Telegram</option>
                    <option value="phone">{isRu ? 'Звонок' : 'Дзвінок'}</option>
                    <option value="email">Email</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Email для сметы (необязательно)' : 'Email для кошторису (необов’язково)'}</label>
                  <input type="email" value={formData.email} onChange={(e) => set({ email: e.target.value })} className={inputClass} />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  aria-invalid={attemptedSubmit && !formData.consent}
                  onChange={(e) => set({ consent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 accent-emerald-600"
                />
                <span>
                  {isRu ? 'Соглашаюсь с обработкой моих данных для ответа на заявку согласно ' : 'Погоджуюся з обробкою моїх даних для відповіді на заявку згідно з '}
                  <Link href={isRu ? '/ru/konfidencialnost' : '/privacy'} target="_blank" className="underline font-semibold text-emerald-700 hover:text-emerald-800">
                    {isRu ? 'политике конфиденциальности' : 'політикою конфіденційності'}
                  </Link>
                  .
                </span>
              </label>

              {error && <p className="text-xs font-semibold text-red-700">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? (isRu ? 'Отправка...' : 'Надсилання...') : isRu ? 'Получить предварительный расчет' : 'Отримати попередній розрахунок'}</span>
              </button>
              <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                {isRu
                  ? 'После заявки менеджер уточнит задачу и подготовит расчет. Документы компании и проект договора предоставляем до подписания.'
                  : 'Після заявки менеджер уточнить задачу і підготує розрахунок. Документи компанії та проєкт договору надаємо до підписання.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
