import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  CUSTOM_FINISHES,
  CUSTOM_FLAVORS,
  CUSTOM_TIERS,
  CartItem,
  formatKGS,
} from '../data/cakes';

interface CustomCakeBuilderProps {
  onAddCustomToCart: (item: CartItem) => void;
}

export function CustomCakeBuilder({ onAddCustomToCart }: CustomCakeBuilderProps) {
  const [selectedTierId, setSelectedTierId] = useState(CUSTOM_TIERS[1].id);
  const [selectedFlavorId, setSelectedFlavorId] = useState(
    CUSTOM_FLAVORS[0].id
  );
  const [selectedFinishId, setSelectedFinishId] = useState(
    CUSTOM_FINISHES[0].id
  );
  const [inscription, setInscription] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  const tier =
    CUSTOM_TIERS.find((t) => t.id === selectedTierId) || CUSTOM_TIERS[0];
  const flavor =
    CUSTOM_FLAVORS.find((f) => f.id === selectedFlavorId) || CUSTOM_FLAVORS[0];
  const finish =
    CUSTOM_FINISHES.find((fn) => fn.id === selectedFinishId) ||
    CUSTOM_FINISHES[0];

  const totalPrice = tier.basePrice + flavor.surcharge + finish.surcharge;

  const handleAddCustomCake = () => {
    const cleanInscription = inscription.trim();
    const cartItem: CartItem = {
      cartKey: `custom-${tier.id}-${flavor.id}-${finish.id}-${cleanInscription}-${deliveryDate}`,
      productId: 'custom-atelier-cake',
      name: `Жеке торт · ${tier.tiers} кабат`,
      category: 'Жеке буйрутма',
      weightLabel: `${tier.weightKg} (${tier.servings})`,
      unitPrice: totalPrice,
      quantity: 1,
      isCustom: true,
      customSpecs: {
        tiers: tier.tiers,
        flavor: flavor.name,
        finish: finish.name,
        inscription: cleanInscription || undefined,
        deliveryDate: deliveryDate || undefined,
      },
    };
    onAddCustomToCart(cartItem);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="custom"
      className="py-16 sm:py-20 bg-[#F2F0EC] border-y border-[#E5E2DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#A68452] mb-2">
            Жеке кондитердик ателье
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181615] text-balance mb-3">
            Өз тортуңуздун архитектурасын түзүңүз
          </h2>
          <p className="text-sm text-[#6B6560]">
            Үлпөт, тушоо той же корпоративдик кече үчүн кабат санын, ички даамын
            жана сырткы жасалгасын тандаңыз. Баасы дароо эсептелет.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Live Architectural SVG Cake Preview & Spec Summary */}
          <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-md p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-[#6B6560] mb-6 pb-4 border-b border-[#F2F0EC]">
                <span>Алдын ала эскиз</span>
                <span className="tabular-nums font-medium text-[#181615]">
                  {tier.weightKg} · {tier.servings}
                </span>
              </div>

              {/* Dynamic SVG Multi-Tier Cake Illustration */}
              <div className="bg-[#FAF9F7] border border-[#F2F0EC] rounded-md py-8 px-4 flex flex-col items-center justify-center min-h-[290px]">
                <svg
                  viewBox="0 0 260 220"
                  className="w-full max-w-[240px] h-auto"
                  aria-label={`${tier.tiers} кабаттуу торт эскизи`}
                >
                  {/* Travertine Cake Stand */}
                  <rect
                    x="36"
                    y="186"
                    width="188"
                    height="9"
                    rx="2"
                    fill="#D8D3CA"
                  />
                  <path d="M108 195H152L158 210H102L108 195Z" fill="#C4BDB2" />

                  {/* Tier 1 (Bottom - Always Visible) */}
                  <rect
                    x="56"
                    y="136"
                    width="148"
                    height="50"
                    rx="3"
                    fill={finish.frostingHex}
                    stroke="#D8D3CA"
                    strokeWidth="1"
                  />
                  {/* Cross-section Filling Hint */}
                  <rect
                    x="56"
                    y="159"
                    width="148"
                    height="4"
                    fill={flavor.fillingColor}
                    fillOpacity="0.65"
                  />

                  {/* Tier 2 */}
                  {tier.tiers >= 2 && (
                    <g>
                      <rect
                        x="78"
                        y="90"
                        width="104"
                        height="46"
                        rx="3"
                        fill={finish.frostingHex}
                        stroke="#D8D3CA"
                        strokeWidth="1"
                      />
                      <rect
                        x="78"
                        y="111"
                        width="104"
                        height="3.5"
                        fill={flavor.fillingColor}
                        fillOpacity="0.65"
                      />
                    </g>
                  )}

                  {/* Tier 3 */}
                  {tier.tiers >= 3 && (
                    <g>
                      <rect
                        x="98"
                        y="48"
                        width="64"
                        height="42"
                        rx="3"
                        fill={finish.frostingHex}
                        stroke="#D8D3CA"
                        strokeWidth="1"
                      />
                      <rect
                        x="98"
                        y="67"
                        width="64"
                        height="3"
                        fill={flavor.fillingColor}
                        fillOpacity="0.65"
                      />
                    </g>
                  )}

                  {/* Top Botanical / Gold Foil Accents */}
                  <circle
                    cx="130"
                    cy={tier.tiers === 3 ? 42 : tier.tiers === 2 ? 84 : 130}
                    r="5"
                    fill={finish.accentHex}
                  />
                  <circle
                    cx="120"
                    cy={tier.tiers === 3 ? 45 : tier.tiers === 2 ? 87 : 133}
                    r="3.5"
                    fill={flavor.fillingColor}
                  />
                  <circle
                    cx="140"
                    cy={tier.tiers === 3 ? 45 : tier.tiers === 2 ? 87 : 133}
                    r="3.5"
                    fill={flavor.coreColor}
                  />
                </svg>

                {inscription.trim() && (
                  <p className="mt-3 font-display italic text-lg text-[#6D1D2E] text-center max-w-[220px] truncate">
                    «{inscription.trim()}»
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E5E2DC] space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Өлчөмү</span>
                <span className="font-medium text-[#181615] text-right">
                  {tier.label}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Ички даамы</span>
                <span className="font-medium text-[#181615] text-right">
                  {flavor.name}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6B6560]">Жасалгасы</span>
                <span className="font-medium text-[#181615] text-right">
                  {finish.name}
                </span>
              </div>

              <div className="pt-4 mt-4 border-t border-[#F2F0EC] flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-[#6B6560]">
                  Болжолдуу баасы
                </span>
                <span className="font-display text-3xl font-semibold text-[#181615] tabular-nums">
                  {formatKGS(totalPrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Configuration Controls */}
          <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-md p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              {/* Step 1: Tiers */}
              <div>
                <h3 className="text-sm font-semibold text-[#181615] mb-3">
                  01. Кабат санын жана көлөмүн тандаңыз
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CUSTOM_TIERS.map((option) => {
                    const active = option.id === selectedTierId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedTierId(option.id)}
                        className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.04]'
                            : 'border-[#E5E2DC] hover:border-[#181615]'
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[#181615]">
                          {option.tiers} кабат
                        </span>
                        <span className="block text-xs text-[#6B6560] mt-0.5">
                          {option.weightKg} · {option.servings}
                        </span>
                        <span className="block text-xs font-medium text-[#6D1D2E] tabular-nums mt-2">
                          {formatKGS(option.basePrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Flavor */}
              <div>
                <h3 className="text-sm font-semibold text-[#181615] mb-3">
                  02. Ички даам айкалышы
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CUSTOM_FLAVORS.map((option) => {
                    const active = option.id === selectedFlavorId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedFlavorId(option.id)}
                        className={`p-4 text-left rounded-md border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          active
                            ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.04]'
                            : 'border-[#E5E2DC] hover:border-[#181615]'
                        }`}
                      >
                        <div>
                          <span className="block text-sm font-semibold text-[#181615]">
                            {option.name}
                          </span>
                          <span className="block text-xs text-[#6B6560] mt-1">
                            {option.notes}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#181615] tabular-nums whitespace-nowrap shrink-0">
                          {option.surcharge > 0
                            ? `+${formatKGS(option.surcharge)}`
                            : 'Негизги'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Finish */}
              <div>
                <h3 className="text-sm font-semibold text-[#181615] mb-3">
                  03. Сырткы каптоо жана декор
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CUSTOM_FINISHES.map((option) => {
                    const active = option.id === selectedFinishId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedFinishId(option.id)}
                        className={`p-4 text-left rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.04]'
                            : 'border-[#E5E2DC] hover:border-[#181615]'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-[#D8D3CA] shrink-0"
                            style={{ backgroundColor: option.frostingHex }}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-[#181615]">
                            {option.name}
                          </span>
                        </div>
                        <span className="block text-xs text-[#6B6560]">
                          {option.description}
                        </span>
                        <span className="block text-xs font-medium text-[#6D1D2E] tabular-nums mt-2">
                          {option.surcharge > 0
                            ? `+${formatKGS(option.surcharge)}`
                            : 'Камтылган'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Inscription & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="custom-inscription"
                    className="block text-xs font-medium text-[#181615] mb-1.5"
                  >
                    Тортко жазуу (милдеттүү эмес)
                  </label>
                  <input
                    id="custom-inscription"
                    type="text"
                    maxLength={40}
                    value={inscription}
                    onChange={(e) => setInscription(e.target.value)}
                    placeholder="Мисалы: Туулган күнүң менен!"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#E5E2DC] rounded-md text-[#181615] placeholder:text-[#9A938C] focus:outline-none focus:border-[#6D1D2E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-date"
                    className="block text-xs font-medium text-[#181615] mb-1.5"
                  >
                    Керектүү күнү
                  </label>
                  <input
                    id="custom-date"
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#E5E2DC] rounded-md text-[#181615] focus:outline-none focus:border-[#6D1D2E]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E2DC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <p className="text-xs text-[#6B6560]">
                Буйрутмадан кийин башкы кондитер деталдарды тактоо үчүн
                байланышат.
              </p>

              <button
                type="button"
                onClick={handleAddCustomCake}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D2E]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Себетке кошулду</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Себетке кошуу · {formatKGS(totalPrice)}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
