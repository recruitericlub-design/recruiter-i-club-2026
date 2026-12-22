'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, ShieldCheck, Video, Bus, Wrench, ArrowRight, MapPin } from 'lucide-react';
import QuotaBookingModal from '@/components/QuotaBookingModal';
import CandidateAccessModal from '@/components/CandidateAccessModal';

const VIDEOS_UK = [
  {
    id: 'transfer-moldova',
    poster: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    criteria: 'Перевірка документів і супровід групи',
    type: 'transfer' as const,
    title: 'Супровід та спецтрансфер групи робітників: Кишинів → Україна',
    badge: 'Супровід групи',
    location: 'Аеропорт Кишинів → Кордон України',
    src: '/videos/transfer_moldova_ukraine.mp4',
    duration: '00:25 хв',
    desc: 'Зустріч закордонних фахівців куратором Recruiter I Club, перевірка пакетів віз D-04 та організований автобусний трансфер через державний кордон.',
  },
  {
    id: 'arrival-ukraine',
    poster: '/workers/builder_ilkhom_34.jpg',
    criteria: 'Поселення та підготовка до першої зміни',
    type: 'transfer' as const,
    title: 'Прибуття робітників на виробничий об’єкт замовника в Україні',
    badge: 'Вже в Україні',
    location: 'Виробничий комплекс, Україна',
    src: '/videos/arrival_in_ukraine.mp4',
    duration: '00:34 хв',
    desc: 'Група прибула безпосередньо на територію підприємства: поселення у житло за стандартом (максимум 4 людини в кімнаті), медогляд та підготовка до першої зміни.',
  },
  {
    id: 'transfer-logistics',
    poster: '/workers/forklift_driver.jpg',
    criteria: 'Координація маршруту та поселення',
    type: 'transfer' as const,
    title: 'Логістичний контроль маршруту та координація поселення',
    badge: 'Супровід групи',
    location: 'Транзитний хаб → Завод',
    src: '/videos/transfer_logistics_group.mp4',
    duration: '00:19 хв',
    desc: 'Кожен етап пересування супроводжується куратором Recruiter I Club із відеозвітом керівництву замовника.',
  },
  {
    id: 'welder-test-1',
    poster: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    criteria: 'Зварювання товстостінної сталі, контроль шва',
    type: 'trade_test' as const,
    title: 'Trade Test: Атестація напівавтоматичного зварювання (MIG / MAG)',
    badge: 'Відеоіспит',
    location: 'Акредитований хаб (Делі / Ташкент)',
    src: '/work-samples/welder_trade_test_1.mp4',
    duration: '00:28 хв',
    desc: 'Практичне виконання таврового та стикового з’єднання товстостінної сталі під кутом перед комісією технічного контролю.',
  },
  {
    id: 'welder-test-2',
    poster: '/work-samples/photo_2026-08-24_15-37-31.jpg',
    criteria: 'Геометрія шва, відсутність пор і шлакових дефектів',
    type: 'trade_test' as const,
    title: 'Trade Test: Контроль геометрії шва та механічні випробування',
    badge: 'Лабораторія ВТК',
    location: 'Екзаменаційний центр',
    src: '/work-samples/welder_trade_test_2.mp4',
    duration: '00:38 хв',
    desc: 'Макрозйомка чистоти зварювального шва, відсутність пор та шлакових дефектів за міжнародним регламентом ISO 9606.',
  },
  {
    id: 'assembly-line-test',
    poster: '/work-samples/photo_2026-08-24_15-37-39.jpg',
    criteria: 'Точність збирання за кресленням і темп роботи',
    type: 'trade_test' as const,
    title: 'Trade Test: Слюсарно-складальні операції та темп роботи',
    badge: 'Норматив швидкості',
    location: 'Складальний цех хабу',
    src: '/work-samples/assembly_line_test.mp4',
    duration: '00:44 хв',
    desc: 'Перевірка точності збирання вузлів за кресленням та дотримання виробничого такту для конвеєрного виробництва.',
  },
];

const VIDEOS_RU = [
  {
    id: 'transfer-moldova',
    poster: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    criteria: 'Проверка документов и сопровождение группы',
    type: 'transfer' as const,
    title: 'Сопровождение и спецтрансфер группы работников: Кишинев → Украина',
    badge: 'Сопровождение группы',
    location: 'Аэропорт Кишинев → Граница Украины',
    src: '/videos/transfer_moldova_ukraine.mp4',
    duration: '00:25 мин',
    desc: 'Встреча иностранных специалистов куратором Recruiter I Club, проверка пакетов документов и организованный автобусный трансфер через границу.',
  },
  {
    id: 'arrival-ukraine',
    poster: '/workers/builder_ilkhom_34.jpg',
    criteria: 'Заселение и подготовка к первой смене',
    type: 'transfer' as const,
    title: 'Прибытие работников на производственный объект заказчика в Украине',
    badge: 'Уже в Украине',
    location: 'Производственный комплекс, Украина',
    src: '/videos/arrival_in_ukraine.mp4',
    duration: '00:34 мин',
    desc: 'Группа прибыла непосредственно на предприятие: заселение в жилье по стандарту (максимум 4 человека в комнате, кухня, душ, туалет), медосмотр и выход на тестовую смену.',
  },
  {
    id: 'transfer-logistics',
    poster: '/workers/forklift_driver.jpg',
    criteria: 'Координация маршрута и расселения',
    type: 'transfer' as const,
    title: 'Логистический контроль маршрута и координация расселения',
    badge: 'Сопровождение группы',
    location: 'Транзитный хаб → Завод',
    src: '/videos/transfer_logistics_group.mp4',
    duration: '00:19 мин',
    desc: 'Каждый этап маршрута сопровождается координатором Recruiter I Club с видеоотчетом для руководства заказчика.',
  },
  {
    id: 'welder-test-1',
    poster: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    criteria: 'Сварка толстостенной стали, контроль шва',
    type: 'trade_test' as const,
    title: 'Trade Test: Аттестация полуавтоматической сварки (MIG / MAG)',
    badge: 'Видеоэкзамен',
    location: 'Аккредитованный хаб (Дели / Ташкент)',
    src: '/work-samples/welder_trade_test_1.mp4',
    duration: '00:28 мин',
    desc: 'Практическое выполнение таврового и стыкового соединения толстостенной стали под углом перед комиссией технического контроля.',
  },
  {
    id: 'welder-test-2',
    poster: '/work-samples/photo_2026-08-24_15-37-31.jpg',
    criteria: 'Геометрия шва, отсутствие пор и шлаковых дефектов',
    type: 'trade_test' as const,
    title: 'Trade Test: Контроль геометрии шва и механические испытания',
    badge: 'Лаборатория ОТК',
    location: 'Экзаменационный центр',
    src: '/work-samples/welder_trade_test_2.mp4',
    duration: '00:38 мин',
    desc: 'Макросъемка чистоты сварочного шва, проверка отсутствия пор и шлаковых дефектов по международному регламенту ISO 9606.',
  },
  {
    id: 'assembly-line-test',
    poster: '/work-samples/photo_2026-08-24_15-37-39.jpg',
    criteria: 'Точность сборки по чертежу и производственный темп',
    type: 'trade_test' as const,
    title: 'Trade Test: Слесарно-сборочные операции и темп работы',
    badge: 'Норматив скорости',
    location: 'Сборочный цех хаба',
    src: '/work-samples/assembly_line_test.mp4',
    duration: '00:44 мин',
    desc: 'Проверка точности сборки узлов по чертежу и соблюдения производственного такта для конвейерного производства.',
  },
];

const PHOTOS_UK = [
  {
    src: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    title: 'Атестований майстер-зварювальник після складання нормативу',
    date: 'Серпень 2026',
  },
  {
    src: '/work-samples/photo_2026-08-24_15-37-31.jpg',
    title: 'Контрольний зразок провару стику під ультразвуковий контроль',
    date: 'Серпень 2026',
  },
  {
    src: '/work-samples/photo_2026-08-24_15-37-39.jpg',
    title: 'Перевірка калібром та штангелем геометричних розмірів деталі',
    date: 'Серпень 2026',
  },
];

const PHOTOS_RU = [
  {
    src: '/work-samples/photo_2026-08-24_15-37-22.jpg',
    title: 'Аттестованный мастер-сварщик после сдачи норматива',
    date: 'Август 2026',
  },
  {
    src: '/work-samples/photo_2026-08-24_15-37-31.jpg',
    title: 'Контрольный образец провара стыка под ультразвуковой контроль',
    date: 'Август 2026',
  },
  {
    src: '/work-samples/photo_2026-08-24_15-37-39.jpg',
    title: 'Проверка калибром и штангенциркулем геометрических размеров детали',
    date: 'Август 2026',
  },
];

export default function TradeTestsClient({ locale = 'uk' }: { locale?: 'uk' | 'ru' }) {
  const isRu = locale === 'ru';
  const [activeTab, setActiveTab] = useState<'all' | 'transfer' | 'trade_test'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [selectedVideoTitle, setSelectedVideoTitle] = useState('');

  const videoItems = isRu ? VIDEOS_RU : VIDEOS_UK;
  const photoSamples = isRu ? PHOTOS_RU : PHOTOS_UK;
  const filteredVideos = activeTab === 'all' ? videoItems : videoItems.filter((v) => v.type === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Video className="w-4 h-4 text-emerald-700" />
          {isRu ? 'Видео сопровождения и практических тестов' : 'Відео супроводу та практичних тестів'}
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          {isRu ? 'Практическая проверка навыков до оформления документов' : 'Відео Recruiter I Club: супровід і Trade Test'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {isRu
            ? 'Здесь собраны реальные видеозаписи сопровождения групп, прибытия работников на объекты в Украине и практические испытания Trade Test. Видео загружаются только после нажатия кнопки воспроизведения.'
            : 'Тут зібрані відеозаписи супроводу груп, прибуття працівників на об’єкти в Україні та практичні випробування. Відео завантажуються лише після натискання кнопки відтворення.'}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setActiveTab('all')}
          className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {isRu ? `Все видеоматериалы (${videoItems.length})` : `Всі відеоматеріали (${videoItems.length})`}
        </button>
        <button
          onClick={() => setActiveTab('transfer')}
          className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'transfer'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Bus className="w-3.5 h-3.5" />
          <span>{isRu ? 'Трансферы и прибытие в Украину' : 'Трансфери & Прибуття в Україну'}</span>
        </button>
        <button
          onClick={() => setActiveTab('trade_test')}
          className={`min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'trade_test'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Wrench className="w-3.5 h-3.5" />
          <span>{isRu ? 'Trade Test аттестации специалистов' : 'Trade Test атестації спеціалістів'}</span>
        </button>
      </div>

      {/* Video Grid with Real HTML5 Players */}
      <div className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {isRu ? 'Видеоматериалы и практические испытания' : 'Відеоматеріали та практичні випробування'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {isRu ? 'Видеоотчеты аттестаций и прибытия работников в Украину' : 'Відеозвіти атестацій та прибуття працівників в Україну'}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
                  <video
                    src={item.src}
                    controls
                    preload="none"
                    poster={item.poster}
                    aria-label={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-[11px] text-white border border-white/15 flex items-center gap-1.5 font-medium pointer-events-none">
                    <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                    <span>{item.location}</span>
                  </span>
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 font-mono text-[10px] text-white border border-white/10 pointer-events-none">
                    {item.duration}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {item.badge}
                    </span>
                    <span className="text-slate-500 font-mono text-[11px]">{item.duration}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  <p className="text-xs text-slate-700">
                    <strong>{isRu ? 'Что проверяется:' : 'Що перевіряється:'}</strong> {item.criteria}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    setSelectedVideoTitle(item.title);
                    setIsAccessModalOpen(true);
                  }}
                  className="w-full min-h-[44px] py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{isRu ? 'Запросить материалы под нашу профессию' : 'Отримати повний доступ до відео та досьє'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Photos from Technical Inspections */}
      <div className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {isRu ? 'Фотоотчеты из экзаменационных хабов' : 'Фотозвіти з екзаменаційних хабів'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {isRu ? 'Контроль качества швов и практических образцов' : 'Контроль якості швів та практичних зразків'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photoSamples.map((photo, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
              <div className="relative h-60 w-full bg-slate-100">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1">
                <h4 className="text-xs font-bold text-slate-900 leading-snug">{photo.title}</h4>
                <span className="text-[10px] text-slate-500 font-mono block">
                  {photo.date} · {isRu ? 'Лаборатория Recruiter I Club' : 'Лабораторія Recruiter I Club'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Verification Guarantee Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-xl space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
          <h3 className="text-xl font-bold text-white">
            {isRu
              ? 'Индивидуальный Trade Test под чертежи вашего предприятия'
              : 'Індивідуальний Trade Test під креслення вашого підприємства'}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          {isRu
            ? 'Есть специфические требования к чертежам или сварочным технологиям? Пришлите тестовое задание или образец узла — экзаменатор в зарубежном хабе проведет аттестацию конкретного кандидата под видеозапись до подписания договора.'
            : 'Маєте специфічні вимоги до креслень або зварювальних технологій? Надішліть нам ваше тестове завдання або зразок вузла — наш екзаменатор у закордонному хабі проведе атестацію конкретного кандидата під відеозапис з мікрометром та ультразвуковим контролем до підписання договору.'}
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-md cursor-pointer"
          >
            {isRu ? 'Заказать индивидуальный Trade Test' : 'Замовити індивідуальний Trade Test'}
          </button>
        </div>
      </div>

      <CandidateAccessModal
        isOpen={isAccessModalOpen}
        onClose={() => {
          setIsAccessModalOpen(false);
          setSelectedVideoTitle('');
        }}
        profession={selectedVideoTitle || (isRu ? 'Trade-Test видео' : 'Trade-Test відео')}
      />

      <QuotaBookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} source={isRu ? 'trade_tests_ru' : 'trade_tests_uk'} />
    </div>
  );
}
