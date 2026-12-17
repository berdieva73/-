import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/cakes';

const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Нукура француз жана бельгия азыктары',
    description:
      'Маргарин, жасалма боёктор жана даам күчөткүчтөр колдонулбайт. Болгону 82.5% таза каймак май, Callebaut шоколады жана табигый жемиш пюрелери.',
  },
  {
    number: '02.',
    title: 'Ар бир тортто тең салмактуу даам',
    description:
      'Канттын көлөмү 30%га азайтылган автордук рецептура. Мусс жана бисквит катмарлары жеңил, абадай жумшак текстурага ээ.',
  },
  {
    number: '03.',
    title: 'Муздатылган атайын жеткирүү',
    description:
      'Торттор +4°C температурадагы изотермикалык кутуларда жеткирилип, салтанат залына чейин кемчиликсиз формасын сактайт.',
  },
];

export function AtelierSection() {
  return (
    <>
      {/* Craftsmanship & Testimonials */}
      <section
        id="atelier"
        className="py-16 sm:py-20 bg-[#FAF9F7] border-b border-[#E5E2DC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#A68452] mb-2">
                Устакана философиясы
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181615] text-balance mb-4">
                Сапатка негизделген кондитердик өнөр
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6560]">
                «Салтанат» ательесинде 2019-жылдан бери 4 200дөн ашуун үйлөнүү
                үлпөтү жана үй-бүлөлүк майрамдар үчүн автордук торттор
                жасалган. Ар бир десерт кол эмгегинин жана так температуралык
                тартиптин натыйжасы.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {CRAFT_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-white border border-[#E5E2DC] rounded-md p-6 flex flex-col gap-2"
                >
                  <span className="text-xs tabular-nums font-medium text-[#A68452]">
                    {pillar.number}
                  </span>
                  <h3 className="text-sm font-semibold text-[#181615]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6B6560]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Client Testimonials adjacent to Craftsmanship claims */}
          <div className="pt-12 border-t border-[#E5E2DC]">
            <p className="text-xs tracking-[0.16em] uppercase text-[#6B6560] mb-6">
              Кардарлардын пикирлери
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-white border border-[#E5E2DC] rounded-md p-6 flex flex-col justify-between gap-6"
                >
                  <p className="text-sm leading-relaxed text-[#181615]">
                    «{item.quote}»
                  </p>
                  <footer className="pt-4 border-t border-[#F2F0EC]">
                    <p className="text-sm font-semibold text-[#181615]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#6B6560] mt-0.5">{item.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery & Atelier Contact Section */}
      <section id="delivery" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.16em] uppercase text-[#A68452] mb-2">
                Жеткирүү жана дарек
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181615] text-balance mb-4">
                Так убагында жана камкордук менен жеткиребиз
              </h2>
              <p className="text-sm leading-relaxed text-[#6B6560]">
                Даяр коллекциядагы тортторду 2 сааттын ичинде жеткиребиз.
                Бишкек шаары боюнча 5 000 сомдон жогору буйрутмаларга жеткирүү
                акысыз.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-[#FAF9F7] border border-[#E5E2DC] rounded-md">
                <MapPin
                  className="w-5 h-5 text-[#6D1D2E] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[#181615] mb-1">
                  Ателье жана дүкөн
                </h3>
                <p className="text-sm text-[#6B6560]">
                  Бишкек ш., Ю. Абдрахманов көч., 142 (Токтогул көч. кесилиши)
                </p>
              </div>

              <div className="p-6 bg-[#FAF9F7] border border-[#E5E2DC] rounded-md">
                <Clock
                  className="w-5 h-5 text-[#6D1D2E] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[#181615] mb-1">
                  Иштөө убактысы
                </h3>
                <p className="text-sm text-[#6B6560]">
                  Дүйшөмбү – Жекшемби: 09:00 – 21:00 (Дем алышсыз)
                </p>
              </div>

              <div className="p-6 bg-[#FAF9F7] border border-[#E5E2DC] rounded-md">
                <Phone
                  className="w-5 h-5 text-[#6D1D2E] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[#181615] mb-1">
                  Консьерж жана буйрутма
                </h3>
                <p className="text-sm text-[#6B6560] tabular-nums">
                  +996 (555) 840 120 · order@saltanat.kg
                </p>
              </div>

              <div className="p-6 bg-[#FAF9F7] border border-[#E5E2DC] rounded-md">
                <ShieldCheck
                  className="w-5 h-5 text-[#6D1D2E] mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[#181615] mb-1">
                  Төлөм шарттары
                </h3>
                <p className="text-sm text-[#6B6560]">
                  Накталай курьерге же QR аркылуу (MBank, O!Деньги, Элкарт)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#181615] text-white/70 py-10 border-t border-[#2C2825]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg tracking-[0.08em] text-white font-semibold">
              САЛТАНАТ
            </span>
            <span aria-hidden="true">·</span>
            <span>Автордук торттор ательеси</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#collection"
              className="hover:text-white transition-colors"
            >
              Коллекция
            </a>
            <a href="#custom" className="hover:text-white transition-colors">
              Жеке торт
            </a>
            <a href="#atelier" className="hover:text-white transition-colors">
              Устакана
            </a>
            <a href="#delivery" className="hover:text-white transition-colors">
              Жеткирүү
            </a>
          </div>

          <p className="text-white/50">© 2026 Салтанат Ательеси. Бишкек.</p>
        </div>
      </footer>
    </>
  );
}
