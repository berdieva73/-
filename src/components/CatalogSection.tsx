import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, ShoppingBag } from 'lucide-react';
import {
  CAKE_PRODUCTS,
  CakeCategory,
  CakeProduct,
  formatKGS,
} from '../data/cakes';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onSelectProduct: (product: CakeProduct) => void;
  onQuickAdd: (product: CakeProduct) => void;
}

const CATEGORIES: CakeCategory[] = [
  'Баары',
  'Классикалык',
  'Мусс торттор',
  'Үлпөт торттору',
];

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export function CatalogSection({
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CakeCategory>('Баары');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CAKE_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Баары' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort(
        (a, b) => a.weights[0].price - b.weights[0].price
      );
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort(
        (a, b) => b.weights[0].price - a.weights[0].price
      );
    }
    return list;
  }, [selectedCategory, searchQuery, sortOrder]);

  const showCustomStudioCard =
    selectedCategory === 'Баары' && searchQuery.trim() === '';

  return (
    <section id="collection" className="py-16 sm:py-20 bg-[#FAF9F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#A68452] mb-2">
              Сезондук витрина
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181615] text-balance">
              Автордук торттор коллекциясы
            </h2>
          </div>

          <p className="text-sm text-[#6B6560] max-w-md">
            Ар бир торт тапшырык түшкөн күнү жаңы даярдалат. Керектүү салмакты
            тандап, дароо буйрутма бериңиз.
          </p>
        </div>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E5E2DC]">
          <div
            role="tablist"
            aria-label="Торт категориялары"
            className="flex items-center gap-1 p-1 bg-[#F2F0EC] rounded-lg overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D2E] ${
                    active
                      ? 'bg-white text-[#181615] shadow-sm'
                      : 'text-[#6B6560] hover:text-[#181615]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B6560] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Даамы же аталышы боюнча издөө..."
                aria-label="Торт издөө"
                className="w-full sm:w-64 pl-10 pr-4 py-2 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181615] placeholder:text-[#9A938C] focus:outline-none focus:border-[#6D1D2E]"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              aria-label="Сорттоо тартиби"
              className="px-3.5 py-2 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181615] focus:outline-none focus:border-[#6D1D2E] cursor-pointer"
            >
              <option value="featured">Ирет: Белгилүү</option>
              <option value="price-asc">Баасы: Арзанынан</option>
              <option value="price-desc">Баасы: Кымбатынан</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E5E2DC] rounded-md">
            <p className="font-display text-2xl text-[#181615] mb-2">
              Сурооңуз боюнча торт табылган жок
            </p>
            <p className="text-sm text-[#6B6560] mb-6">
              Издөө сөзүн өзгөртүп көрүңүз же бардык коллекцияны ачыңыз.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Баары');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 text-sm font-medium bg-[#6D1D2E] text-white rounded-md hover:bg-[#551523] transition-colors cursor-pointer"
            >
              Баарын көрсөтүү
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const startingPrice = product.weights[0].price;
              const startingWeight = product.weights[0].label;

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#E5E2DC] rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Card Image (~70% focus on clean stone backdrop) */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full bg-[#F2F0EC] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6D1D2E]"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Card Details — Strictly unboxed metadata with typographic separator */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#6B6560] mb-2">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.availability}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6D1D2E]"
                      >
                        <h3 className="font-display text-2xl font-medium text-[#181615] group-hover:text-[#6D1D2E] transition-colors leading-snug mb-1">
                          {product.name}
                        </h3>
                      </button>

                      <p className="text-sm text-[#6B6560] line-clamp-2 mb-5">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F2F0EC] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] text-[#6B6560]">
                          {startingWeight} баштап
                        </span>
                        <span className="text-base font-semibold text-[#181615] tabular-nums">
                          {formatKGS(startingPrice)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="px-3.5 py-2 text-xs font-medium text-[#181615] border border-[#E5E2DC] rounded-md hover:border-[#181615] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Тандоо
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          aria-label={`${product.name} себетке кошуу`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#6D1D2E] text-white rounded-md hover:bg-[#551523] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Себетке</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Slot 6: Bespoke Atelier Card with architectural SVG cake illustration */}
            {showCustomStudioCard && (
              <article className="bg-[#181615] text-white border border-[#2C2825] rounded-md overflow-hidden flex flex-col justify-between">
                <div className="aspect-[4/3] w-full bg-[#211E1C] flex items-center justify-center p-8 border-b border-[#2C2825]">
                  <svg
                    viewBox="0 0 240 170"
                    fill="none"
                    aria-hidden="true"
                    className="w-full max-w-[210px] h-auto"
                  >
                    <line
                      x1="28"
                      y1="146"
                      x2="212"
                      y2="146"
                      stroke="#A68452"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                    />
                    <rect
                      x="48"
                      y="108"
                      width="144"
                      height="38"
                      rx="2"
                      stroke="#E5E2DC"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="68"
                      y="72"
                      width="104"
                      height="36"
                      rx="2"
                      stroke="#E5E2DC"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="90"
                      y="38"
                      width="60"
                      height="34"
                      rx="2"
                      stroke="#A68452"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M120 18C124 24 128 28 120 38C112 28 116 24 120 18Z"
                      stroke="#A68452"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="48"
                      y1="127"
                      x2="192"
                      y2="127"
                      stroke="#A68452"
                      strokeWidth="0.8"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="68"
                      y1="90"
                      x2="172"
                      y2="90"
                      stroke="#A68452"
                      strokeWidth="0.8"
                      strokeDasharray="3 3"
                    />
                  </svg>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#C5A059] mb-2">
                      Жеке ателье · 48 саатта
                    </p>
                    <h3 className="font-display text-2xl font-medium text-white leading-snug mb-1">
                      Жеке дизайндагы торт түзүңүз
                    </h3>
                    <p className="text-sm text-white/70 mb-5">
                      Кабат санын, ички даамын, жабуусун жана торт бетиндеги
                      куттуктоо жазуусун өзүңүз тандаңыз.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] text-white/60">
                        2.0 кг баштап
                      </span>
                      <span className="text-base font-semibold text-white tabular-nums">
                        {formatKGS(4500)}
                      </span>
                    </div>

                    <a
                      href="#custom"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-white text-[#181615] rounded-md hover:bg-[#F2F0EC] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Конструкторду ачуу</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
