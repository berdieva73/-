import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/cakes';
import { ResilientImage } from './ResilientImage';

const SERVICE_HIGHLIGHTS = [
  {
    title: '2 саатта муздак жеткирүү',
    detail: 'Бишкек боюнча +4°C термоконтейнерде',
  },
  {
    title: '100% табигый азыктар',
    detail: 'Бельгия шоколады, француз каймак майы',
  },
  {
    title: '5 000 сомдон бекер жеткирүү',
    detail: 'Же Абдрахманов 142 дарегинен алып кетүү',
  },
  {
    title: 'Жеке эскиз 48 саатта',
    detail: 'Салтанатыңызга ылайыкталган автордук дизайн',
  },
];

export function Hero() {
  return (
    <section className="border-b border-[#E5E2DC] bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Primary Action */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#6B6560] mb-5">
                Бишкек · Автордук кондитердик үй
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.06] text-[#181615] text-balance mb-6">
                Ар бир салтанаттын назик даамы жана эстетикасы
              </h1>
              <p className="text-base leading-relaxed text-[#6B6560] max-w-md mb-8">
                Мадагаскар ванили, 70% Бельгия шоколады жана Кыргызстандын тоо
                балынан күн сайын жаңы бышырылган премиум торттор.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D2E]"
                >
                  <span>Коллекцияны көрүү</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#custom"
                  className="inline-flex items-center px-5 py-3.5 text-sm font-medium text-[#181615] border border-[#D8D3CA] rounded-md hover:border-[#181615] hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615]"
                >
                  Жеке буйрутма берүү
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5E2DC] flex items-center justify-between gap-6 text-xs text-[#6B6560]">
              <span>Күн сайын 09:00 – 21:00</span>
              <span aria-hidden="true">·</span>
              <span>Бишкек ш., Ю. Абдрахманов көч., 142</span>
            </div>
          </div>

          {/* Right Column: Full-bleed Signature Cake Photography */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-md bg-[#F2F0EC] min-h-[320px] sm:min-h-[420px] lg:min-h-[500px]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Салтанат ательесинин эки кабаттуу автордук торту: жаңы анжир, фисташка жана ак роза гүлдөрү менен кооздолгон"
              fallbackTitle="Салтанат · Автордук торттор"
              className="w-full h-full object-cover object-center lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.14em] uppercase text-white/80 mb-1">
                  Күндүн тандоосу
                </p>
                <p className="font-display text-2xl sm:text-[28px] text-white font-medium leading-tight">
                  Анжир, фисташка & 24к алтын жалбыракча
                </p>
              </div>
              <a
                href="#custom"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-white border-b border-white/60 hover:border-white pb-0.5 whitespace-nowrap shrink-0 transition-colors"
              >
                Ушундай торт заказ кылуу
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Strip below Hero Split */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E5E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICE_HIGHLIGHTS.map((item, idx) => (
            <div key={item.title} className="flex flex-col gap-1">
              <span className="text-xs tabular-nums text-[#A68452] font-medium">
                0{idx + 1}.
              </span>
              <h2 className="text-sm font-semibold text-[#181615]">
                {item.title}
              </h2>
              <p className="text-xs text-[#6B6560] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
