import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, FileText, Globe2, Users } from 'lucide-react';
import LeadCta from './LeadCta';
import { COUNTRY_PROFESSION_PAGES } from '@/lib/countryProfessionPages';

export default function SeoLeadSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-4xl space-y-4">
          <span className="inline-flex rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wide px-3.5 py-1.5">
            Рекрутингові компанії та агенції для підприємств
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Recruiter I Club як центр рекрутингу іноземців для виробництва, складів і будівництва
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Якщо вакансія висить третій місяць, проблема вже не в оголошенні. Підприємству потрібна зміна, яка вийде, навчиться один раз і закриє вакансію зі стабільною зміною з горизонтом рік і довше, без постійного пошуку, текучки і страху мобілізації.
            Ми підбираємо працівників з Узбекистану, Індії та Бангладеш, ведемо дозвіл на роботу, візу D-04, посвідку, приїзд і перші тижні адаптації.
            Непал і Філіппіни перевіряємо під конкретний запит і одразу пропонуємо доступну альтернативу, якщо маршрут закритий.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-7 shadow-lg">
            <Users className="w-7 h-7 text-emerald-400 mb-4" />
            <h3 className="text-xl font-black mb-3">Узбекистан: або вони, або нікого</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Узбецький працівник рідко поїде дешевше очікуваного доходу від $900. Порівнюйте не тільки зарплату.
              Порівнюйте спільну робочу мову, бригаду, передбачувану зміну, простій, переробки, текучку і ціну бронювання українських працівників.
            </p>
            <Link href="/countries/uzbekistan" className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-emerald-300 hover:underline">
              Працівники з Узбекистану <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-6 sm:p-7">
            <Calculator className="w-7 h-7 text-emerald-700 mb-4" />
            <h3 className="text-xl font-black text-slate-900 mb-3">Ціна без прихованих рядків</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Мінімальне тестове замовлення — від 3 працівників (перші замовлення зазвичай 3–8 людей). Пакет під ключ коштує від $500 за працівника з усіма документами — це не комісія і не відсоток від зарплати. Невеликий вхід запускає замовлення, далі етапи за процесом, фінальний розрахунок після приїзду і виходу людини на роботу. Точну ціну називаємо після анкети. Державний збір, віза, посвідка і переклади вже всередині пакета під ключ, зверху їх не додаємо. Окремо в кошторисі показуємо зарплату з податками, житло (стандарт: максимум 4 людини в кімнаті, кухня, душ, туалет), харчування, транспорт і дорогу, якщо її оплачує роботодавець. Так кошторис можна передати керівнику.
            </p>
            <Link href="/calculator" className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-emerald-800 hover:underline">
              Розрахувати повну вартість <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-amber-50/70 border border-amber-200 p-6 sm:p-7">
            <FileText className="w-7 h-7 text-amber-700 mb-4" />
            <h3 className="text-xl font-black text-slate-900 mb-3">Документи без казок про строки</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Дозвіл на роботу розглядають до 7 робочих днів при повному пакеті. Але це не строк усього проекту.
              Узбекистан плануйте 20–45 днів, Індію 8–13 тижнів, Бангладеш 8–14 тижнів від договору до першої зміни.
            </p>
            <Link href="/documents/work-permit" className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-emerald-800 hover:underline">
              Дозвіл на роботу іноземцю <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <Globe2 className="w-6 h-6 text-emerald-700" />
            <h3 className="text-2xl font-black text-slate-900">Країна плюс професія: сторінки під конкретну вакансію</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COUNTRY_PROFESSION_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/napryamky/${page.slug}`}
                className="group rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-emerald-300 p-5 shadow-sm transition"
              >
                <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 mb-2">{page.country}</div>
                <div className="font-black text-slate-900 group-hover:text-emerald-800 leading-snug">{page.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">{page.salary}. {page.timing}.</p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-emerald-800">
                  Дивитися умови <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <LeadCta
          source="homepage_seo_lead_section"
          title="Вакансія не закривається локально?"
          text="Напишіть професію, кількість людей і місто підприємства. Менеджер підтвердить поточний маршрут, зарплату, строк і точний кошторис. Якщо запит закрити не зможемо, скажемо до договору."
        />
      </div>
    </section>
  );
}
