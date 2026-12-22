'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, CheckCircle2, ShieldCheck, Send, MessageSquare } from 'lucide-react';
import { PROFESSIONS_DATA } from '@/lib/professionsData';
import { CONTACTS, COUNTRY_FACTS } from '@/lib/siteFacts';

export interface LeadContext {
  profession?: string;
  candidateName?: string;
  country?: string;
  workersCount?: number | string;
  calculatorSummary?: string;
  source?: string;
}

interface QuotaBookingModalProps extends LeadContext {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: string;
}

const inputClass =
  'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20';
const labelClass = 'block text-xs font-bold text-slate-700 mb-1';

export default function QuotaBookingModal(props: QuotaBookingModalProps) {
  const { isOpen, onClose } = props;
  const pathname = usePathname();
  const isRu = pathname?.startsWith('/ru');
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [leadId, setLeadId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    city: '',
    desiredStart: '',
    preferredContact: 'whatsapp',
    workersCount: '',
    category: '',
    country: '',
    consent: false,
    website: '',
    salaryOffer: '',
    housing: '',
    peoplePerRoom: '',
    schedule: '',
  });

  // Preserve the context the visitor came from instead of inventing defaults.
  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setStep(1);
    setLeadId('');
    setAttemptedSubmit(false);
    setError('');
    setFormData((prev) => ({
      ...prev,
      category: props.profession || props.preselectedCategory || prev.category || '',
      country: props.country || prev.country || '',
      workersCount:
        props.workersCount !== undefined && props.workersCount !== ''
          ? String(props.workersCount)
          : prev.workersCount,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, props.profession, props.preselectedCategory, props.country, props.workersCount]);

  useEffect(() => {
    (window as unknown as { __riclubLeadFormOpen?: boolean }).__riclubLeadFormOpen = isOpen;
    return () => { (window as unknown as { __riclubLeadFormOpen?: boolean }).__riclubLeadFormOpen = false; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    if (!formData.company.trim() || !formData.category.trim() || !formData.workersCount.trim() || !formData.name.trim() || !formData.phone.trim()) {
      setError(
        isRu
          ? 'Заполните обязательные поля: предприятие, профессия, количество работников, имя и телефон.'
          : 'Заповніть обов’язкові поля: підприємство, професія, кількість працівників, ім’я та телефон.'
      );
      return;
    }
    if (!formData.consent) {
      setError(
        isRu
          ? 'Подтвердите согласие на обработку данных, чтобы мы могли обработать заявку.'
          : 'Підтвердьте згоду на обробку даних, щоб ми могли обробити заявку.'
      );
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          company: formData.company,
          city: formData.city,
          desiredStart: formData.desiredStart,
          preferredContact: formData.preferredContact,
          messenger: formData.preferredContact,
          workersNeeded: formData.workersCount,
          headcount: formData.workersCount,
          industry: formData.category,
          specialization: formData.category,
          profession: formData.category,
          country: formData.country,
          candidateName: props.candidateName || '',
          calculatorSummary: props.calculatorSummary || '',
          consent: formData.consent,
          source: props.source || (isRu ? 'lead_modal_ru' : 'lead_modal_ua'),
          page: pathname || '',
          website: formData.website,
          stage: 1,
          readiness: 'stage1_saved',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('lead failed');
      // Stage 1 is saved immediately; stage 2 is optional and never blocks the lead.
      setLeadId(data.dealId || data.leadId || '');
      setStep(2);
    } catch {
      setError(
        isRu
          ? `Не удалось отправить заявку. Позвоните нам: ${CONTACTS.phoneDisplay} или напишите на ${CONTACTS.email}.`
          : `Не вдалося надіслати заявку. Зателефонуйте нам: ${CONTACTS.phoneDisplay} або напишіть на ${CONTACTS.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStage2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true); setError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name, phone: formData.phone, email: formData.email,
          company: formData.company, city: formData.city, desiredStart: formData.desiredStart,
          preferredContact: formData.preferredContact, messenger: formData.preferredContact,
          workersNeeded: formData.workersCount, headcount: formData.workersCount,
          profession: formData.category, industry: formData.category, specialization: formData.category,
          country: formData.country, candidateName: props.candidateName || '',
          calculatorSummary: props.calculatorSummary || '', consent: formData.consent,
          source: props.source || (isRu ? 'lead_modal_ru' : 'lead_modal_ua'), page: pathname || '',
          website: formData.website, stage: 2, leadId, dealId: leadId,
          salaryOffer: formData.salaryOffer, housing: formData.housing,
          peoplePerRoom: formData.peoplePerRoom, schedule: formData.schedule,
          readiness: 'stage2_detailed',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error('lead stage2 failed');
      setSubmitted(true);
    } catch {
      setError(isRu ? 'Заявка уже сохранена, детали не отправились. Менеджер уточнит их при звонке.' : 'Заявку вже збережено, деталі не надіслалися. Менеджер уточнить їх під час дзвінка.');
    } finally { setIsSubmitting(false); }
  };

  const set = (patch: Partial<typeof formData>) => setFormData((p) => ({ ...p, ...patch }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl text-slate-900 my-auto">
        <button
          onClick={onClose}
          aria-label={isRu ? 'Закрыть' : 'Закрити'}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
              {step === 2
                ? (isRu ? 'Заявка сохранена. Шаг 2, необязательный' : 'Заявку збережено. Крок 2, необов’язковий')
                : (isRu ? 'Заявка на подбор персонала, шаг 1 из 2' : 'Заявка на підбір персоналу, крок 1 з 2')}
            </h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              {step === 2
                ? (isRu ? 'Контакт уже у менеджера, брошенный второй шаг заявку не теряет. Добавьте детали, если хотите точную смету быстрее, или пропустите шаг.' : 'Контакт уже у менеджера, покинутий другий крок заявку не втрачає. Додайте деталі, якщо хочете точний кошторис швидше, або пропустіть крок.')
                : (isRu ? 'Предприятие, профессия, количество, город и контакт. Заявка сохраняется сразу после этого шага, детали зарплаты и жилья можно добавить вторым необязательным шагом.' : 'Підприємство, професія, кількість, місто і контакт. Заявка зберігається одразу після цього кроку, деталі зарплати і житла можна додати другим необов’язковим кроком.')}
            </p>
            {(props.candidateName || props.calculatorSummary) && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                {props.candidateName && (
                  <div>
                    {isRu ? 'Кандидат из вашего запроса: ' : 'Кандидат із вашого запиту: '}
                    <strong>{props.candidateName}</strong>
                    {props.profession ? ` (${props.profession})` : ''}
                  </div>
                )}
                {props.calculatorSummary && <div>{props.calculatorSummary}</div>}
              </div>
            )}

            {step === 1 ? (<form onSubmit={handleSubmit} noValidate className="space-y-3.5">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className={labelClass}>{isRu ? 'Название предприятия *' : 'Назва підприємства *'}</label>
                  <input type="text" aria-invalid={attemptedSubmit && !formData.company.trim()} value={formData.company} onChange={(e) => set({ company: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Профессия *' : 'Професія *'}</label>
                  <select aria-invalid={attemptedSubmit && !formData.category.trim()} value={formData.category} onChange={(e) => set({ category: e.target.value })} className={inputClass}>
                    <option value="">{isRu ? 'Выберите профессию' : 'Оберіть професію'}</option>
                    {Object.values(PROFESSIONS_DATA).map((p) => (
                      <option key={p.slug} value={isRu ? p.titleRu : p.title}>{isRu ? p.titleRu : p.title}</option>
                    ))}
                    <option value={isRu ? 'Другая специальность' : 'Інша спеціальність'}>
                      {isRu ? 'Другая специальность' : 'Інша спеціальність'}
                    </option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>{isRu ? 'Количество работников *' : 'Кількість працівників *'}</label>
                  <input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    aria-invalid={attemptedSubmit && !formData.workersCount.trim()}
                    placeholder={isRu ? 'От 3 человек' : 'Від 3 людей'}
                    value={formData.workersCount}
                    onChange={(e) => set({ workersCount: e.target.value })}
                    className={inputClass}
                  />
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
                  <label className={labelClass}>{isRu ? 'Страна, если есть предпочтение' : 'Країна, якщо є перевага'}</label>
                  <select value={formData.country} onChange={(e) => set({ country: e.target.value })} className={inputClass}>
                    <option value="">{isRu ? 'Подскажите лучший вариант' : 'Підкажіть найкращий варіант'}</option>
                    {COUNTRY_FACTS.map((c) => (
                      <option key={c.slug} value={isRu ? c.nameRu : c.name}>{isRu ? c.nameRu : c.name}</option>
                    ))}
                  </select>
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
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? (isRu ? 'Сохранение...' : 'Збереження...') : isRu ? 'Сохранить заявку и продолжить' : 'Зберегти заявку і продовжити'}</span>
              </button>
              <p className="flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                {isRu
                  ? 'Документы компании и проект договора предоставляем до подписания. Пакет под ключ со всеми документами оплачивается этапами, финальный расчет после приезда и выхода работника, зарплата и месячные расходы подтверждаются в смете.'
                  : 'Документи компанії та проєкт договору надаємо до підписання. Пакет під ключ з усіма документами сплачується етапами, фінальний розрахунок після приїзду і виходу працівника, зарплата і місячні витрати підтверджуються в кошторисі.'}
              </p>
            </form>) : (
              <form onSubmit={handleStage2} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div><label className={labelClass}>{isRu ? 'Зарплата, которую готовы предложить' : 'Зарплата, яку готові запропонувати'}</label><input type="text" placeholder="$900 net" value={formData.salaryOffer} onChange={(e) => set({ salaryOffer: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>{isRu ? 'Жилье' : 'Житло'}</label><input type="text" placeholder={isRu ? 'Квартира, хостел, свое' : 'Квартира, хостел, своє'} value={formData.housing} onChange={(e) => set({ housing: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>{isRu ? 'Людей в комнате' : 'Людей у кімнаті'}</label><input type="number" min={1} max={10} placeholder="4" value={formData.peoplePerRoom} onChange={(e) => set({ peoplePerRoom: e.target.value })} className={inputClass} /></div>
                  <div><label className={labelClass}>{isRu ? 'Желаемая дата выхода' : 'Бажана дата виходу'}</label><input type="date" value={formData.desiredStart} onChange={(e) => set({ desiredStart: e.target.value })} className={inputClass} /></div>
                  <div className="sm:col-span-2"><label className={labelClass}>{isRu ? 'График работы' : 'Графік роботи'}</label><input type="text" placeholder={isRu ? '5/2, смены, переработки' : '5/2, зміни, переробки'} value={formData.schedule} onChange={(e) => set({ schedule: e.target.value })} className={inputClass} /></div>
                </div>
                {error && <p className="text-xs font-semibold text-red-700">{error}</p>}
                <button type="submit" disabled={isSubmitting} className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50">
                  <Send className="w-4 h-4" /><span>{isSubmitting ? (isRu ? 'Отправка...' : 'Надсилання...') : isRu ? 'Отправить детали' : 'Надіслати деталі'}</span>
                </button>
                <button type="button" onClick={() => setSubmitted(true)} className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer">
                  {isRu ? 'Пропустить, заявка уже сохранена' : 'Пропустити, заявку вже збережено'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">{isRu ? 'Заявка принята' : 'Заявку прийнято'}</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              {isRu
                ? 'Менеджер свяжется выбранным способом, подтвердит текущий маршрут, зарплату, срок и точную смету под ваше предприятие.'
                : 'Менеджер зв’яжеться обраним способом, підтвердить поточний маршрут, зарплату, строк і точний кошторис під ваше підприємство.'}
            </p>
            <div className="flex justify-center gap-4 text-xs font-bold">
              <a href={CONTACTS.phoneHref} className="text-emerald-700 hover:underline">{CONTACTS.phoneDisplay}</a>
              <a href={CONTACTS.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-700 hover:underline">
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
            <button onClick={onClose} className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer">
              {isRu ? 'Закрыть' : 'Закрити'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
