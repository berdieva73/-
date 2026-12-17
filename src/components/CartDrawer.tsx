import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, SavedOrder, formatKGS } from '../data/cakes';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orders: SavedOrder[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onPlaceOrder: (order: SavedOrder) => void;
}

const FREE_DELIVERY_THRESHOLD = 5000;
const STANDARD_DELIVERY_FEE = 300;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  orders,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [view, setView] = useState<'cart' | 'checkout' | 'confirmed' | 'orders'>(
    'cart'
  );
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>(
    'delivery'
  );
  const [address, setAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState('Жакынкы 2 саатта');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'qr'>('qr');
  const [formError, setFormError] = useState('');
  const [latestOrder, setLatestOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && view === 'confirmed' && items.length > 0) {
      setView('cart');
    }
  }, [isOpen, items.length, view]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    deliveryType === 'pickup' || qualifiesFreeDelivery || subtotal === 0
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeProgressPct = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim()) {
      setFormError('Сураныч, аты-жөнүңүздү жазыңыз.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setFormError('Сураныч, туура телефон номерин киргизиңиз.');
      return;
    }
    if (deliveryType === 'delivery' && !address.trim()) {
      setFormError('Сураныч, жеткирүү дарегин көрсөтүңүз.');
      return;
    }

    const orderNumber = `SL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: SavedOrder = {
      orderNumber,
      createdAt: new Date().toLocaleString('ky-KG', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryType,
      address:
        deliveryType === 'pickup'
          ? 'Устакана: Ю. Абдрахманов көч., 142'
          : address.trim(),
      timeSlot,
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      status: 'Тастыкталды · Даярдалууда',
    };

    onPlaceOrder(newOrder);
    setLatestOrder(newOrder);
    setView('confirmed');
    setCustomerName('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Себет жана буйрутма"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#FAF9F7] h-full flex flex-col border-l border-[#E5E2DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E5E2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setView('cart')}
              className={`text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                view === 'cart' || view === 'checkout' || view === 'confirmed'
                  ? 'border-[#6D1D2E] text-[#181615]'
                  : 'border-transparent text-[#6B6560] hover:text-[#181615]'
              }`}
            >
              Себет ({items.reduce((s, i) => s + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => setView('orders')}
              className={`text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                view === 'orders'
                  ? 'border-[#6D1D2E] text-[#181615]'
                  : 'border-transparent text-[#6B6560] hover:text-[#181615]'
              }`}
            >
              Буйрутмалар ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Себетти жабуу"
            className="p-2 text-[#6B6560] hover:text-[#181615] hover:bg-[#F2F0EC] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {view === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="py-14 text-center">
                  <p className="font-display text-2xl text-[#181615] mb-2">
                    Азырынча буйрутмалар жок
                  </p>
                  <p className="text-sm text-[#6B6560]">
                    Биринчи буйрутмаңызды бергенден кийин дүмүрчөк ушул жерде
                    сакталат.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="bg-white border border-[#E5E2DC] rounded-md p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#181615] tabular-nums">
                        Буйрутма #{order.orderNumber}
                      </span>
                      <span className="text-xs text-[#6D1D2E] font-medium">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6560]">
                      {order.createdAt} · {order.timeSlot}
                    </p>
                    <div className="pt-2 border-t border-[#F2F0EC] space-y-1.5">
                      {order.items.map((item) => (
                        <div
                          key={item.cartKey}
                          className="flex justify-between text-xs text-[#181615]"
                        >
                          <span>
                            {item.name} ({item.weightLabel}) × {item.quantity}
                          </span>
                          <span className="tabular-nums font-medium">
                            {formatKGS(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-[#F2F0EC] flex justify-between text-sm font-semibold text-[#181615]">
                      <span>Жалпы</span>
                      <span className="tabular-nums">
                        {formatKGS(order.total)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {view === 'confirmed' && latestOrder && (
            <div className="bg-white border border-[#E5E2DC] rounded-md p-6 text-center space-y-4">
              <CheckCircle2
                className="w-10 h-10 text-[#6D1D2E] mx-auto"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#A68452] mb-1">
                  Буйрутма #{latestOrder.orderNumber}
                </p>
                <h3 className="font-display text-3xl font-medium text-[#181615]">
                  Ырахмат, буйрутмаңыз кабыл алынды
                </h3>
              </div>
              <p className="text-sm text-[#6B6560]">
                Менеджерибиз 10 мүнөттүн ичинде{' '}
                <span className="font-medium text-[#181615]">
                  {latestOrder.phone}
                </span>{' '}
                номерине байланышып, деталдарды тактайт.
              </p>

              <div className="text-left bg-[#FAF9F7] border border-[#E5E2DC] rounded-md p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B6560]">Алуучу:</span>
                  <span className="font-medium text-[#181615]">
                    {latestOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6560]">Дарек:</span>
                  <span className="font-medium text-[#181615] text-right max-w-[200px]">
                    {latestOrder.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6560]">Убакыт:</span>
                  <span className="font-medium text-[#181615]">
                    {latestOrder.timeSlot}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E5E2DC] text-sm font-semibold text-[#181615]">
                  <span>Төлөнүүчү сумма:</span>
                  <span className="tabular-nums">
                    {formatKGS(latestOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setView('cart');
                  onClose();
                }}
                className="w-full py-3 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors cursor-pointer"
              >
                Витринага кайтуу
              </button>
            </div>
          )}

          {view === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag
                    className="w-10 h-10 text-[#C4BDB2] mx-auto mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl text-[#181615] mb-2">
                    Себетиңиз азырынча бош
                  </h3>
                  <p className="text-sm text-[#6B6560] mb-6">
                    Коллекциядан даяр торт тандаңыз же жеке дизайн түзүңүз.
                  </p>
                  <a
                    href="#collection"
                    onClick={onClose}
                    className="inline-flex items-center px-5 py-2.5 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors"
                  >
                    Коллекцияны көрүү
                  </a>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Free Delivery Progress */}
                  <div className="bg-white border border-[#E5E2DC] rounded-md p-4">
                    <p className="text-xs text-[#181615] mb-2">
                      {qualifiesFreeDelivery ? (
                        <span className="font-medium text-[#6D1D2E]">
                          Бишкек боюнча бекер жеткирүү ачылды
                        </span>
                      ) : (
                        <>
                          Бекер жеткирүү үчүн дагы{' '}
                          <span className="font-semibold tabular-nums">
                            {formatKGS(remainingForFree)}
                          </span>{' '}
                          кошуңуз
                        </>
                      )}
                    </p>
                    <div className="h-1.5 w-full bg-[#F2F0EC] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#6D1D2E] transition-all duration-300"
                        style={{ width: `${freeProgressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Cart Items List */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.cartKey}
                        className="bg-white border border-[#E5E2DC] rounded-md p-4 flex flex-col gap-3"
                      >
                        <div className="flex justify-between items-start gap-3">
                          <div>
                            <p className="text-[11px] uppercase tracking-wider text-[#6B6560]">
                              {item.category}
                            </p>
                            <h4 className="font-display text-xl font-medium text-[#181615] leading-snug">
                              {item.name}
                            </h4>
                            <p className="text-xs text-[#6B6560] mt-0.5">
                              {item.weightLabel}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`${item.name} өчүрүү`}
                            className="p-1.5 text-[#9A938C] hover:text-[#6D1D2E] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        {item.customSpecs && (
                          <div className="text-xs text-[#6B6560] bg-[#FAF9F7] p-2.5 rounded border border-[#F2F0EC] space-y-0.5">
                            <p>Даам: {item.customSpecs.flavor}</p>
                            <p>Жабуу: {item.customSpecs.finish}</p>
                            {item.customSpecs.inscription && (
                              <p>Жазуу: «{item.customSpecs.inscription}»</p>
                            )}
                            {item.customSpecs.deliveryDate && (
                              <p>Күнү: {item.customSpecs.deliveryDate}</p>
                            )}
                          </div>
                        )}

                        {item.note && (
                          <p className="text-xs text-[#6B6560] italic">
                            Открытка: «{item.note}»
                          </p>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-[#F2F0EC]">
                          <div className="inline-flex items-center border border-[#E5E2DC] rounded-md">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, -1)}
                              aria-label="Санын азайтуу"
                              className="p-1.5 text-[#181615] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-3 text-xs font-semibold tabular-nums text-[#181615]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.cartKey, 1)}
                              aria-label="Санын көбөйтүү"
                              className="p-1.5 text-[#181615] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#181615] tabular-nums">
                            {formatKGS(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form
              id="checkout-form"
              onSubmit={handleSubmitOrder}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => setView('cart')}
                className="text-xs font-medium text-[#6D1D2E] hover:underline cursor-pointer"
              >
                ← Себетке кайтуу
              </button>

              <h3 className="font-display text-2xl font-medium text-[#181615]">
                Буйрутманы тариздөө
              </h3>

              {/* Delivery Type Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2F0EC] rounded-md">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                    deliveryType === 'delivery'
                      ? 'bg-white text-[#181615] shadow-sm'
                      : 'text-[#6B6560]'
                  }`}
                >
                  Курьер жеткирүү
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                    deliveryType === 'pickup'
                      ? 'bg-white text-[#181615] shadow-sm'
                      : 'text-[#6B6560]'
                  }`}
                >
                  Өзү алып кетүү
                </button>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#181615] mb-1"
                >
                  Аты-жөнүңүз
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Мисалы: Алина Бакирова"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md focus:outline-none focus:border-[#6D1D2E]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#181615] mb-1"
                >
                  Телефон номери
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+996 555 123 456"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md tabular-nums focus:outline-none focus:border-[#6D1D2E]"
                />
              </div>

              {deliveryType === 'delivery' ? (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-medium text-[#181615] mb-1"
                  >
                    Бишкек боюнча дарек
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Көчөсү, үй №, батир же мейманкана"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md focus:outline-none focus:border-[#6D1D2E]"
                  />
                </div>
              ) : (
                <div className="p-3 bg-white border border-[#E5E2DC] rounded-md text-xs text-[#6B6560]">
                  Алып кетүү дареги: Бишкек ш., Ю. Абдрахманов көч., 142 (09:00 –
                  21:00)
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-time"
                  className="block text-xs font-medium text-[#181615] mb-1"
                >
                  Ыңгайлуу убакыт
                </label>
                <select
                  id="checkout-time"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-md focus:outline-none focus:border-[#6D1D2E]"
                >
                  <option value="Жакынкы 2 саатта">Жакынкы 2 саатта</option>
                  <option value="Эртең менен (10:00 – 13:00)">
                    Эртең менен (10:00 – 13:00)
                  </option>
                  <option value="Түштөн кийин (13:00 – 17:00)">
                    Түштөн кийин (13:00 – 17:00)
                  </option>
                  <option value="Кечинде (17:00 – 21:00)">
                    Кечинде (17:00 – 21:00)
                  </option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#181615] mb-1.5">
                  Төлөм ыкмасы
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qr')}
                    className={`p-3 text-left text-xs rounded-md border cursor-pointer ${
                      paymentMethod === 'qr'
                        ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.04] font-semibold text-[#181615]'
                        : 'border-[#E5E2DC] bg-white text-[#6B6560]'
                    }`}
                  >
                    QR (MBank / O!Деньги)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-3 text-left text-xs rounded-md border cursor-pointer ${
                      paymentMethod === 'cash'
                        ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.04] font-semibold text-[#181615]'
                        : 'border-[#E5E2DC] bg-white text-[#6B6560]'
                    }`}
                  >
                    Накталай курьерге
                  </button>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#6D1D2E] bg-[#6D1D2E]/10 px-3 py-2 rounded"
                >
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {(view === 'cart' || view === 'checkout') && items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E5E2DC] space-y-4">
            <div className="space-y-1.5 text-xs text-[#6B6560]">
              <div className="flex justify-between">
                <span>Торттордун суммасы</span>
                <span className="tabular-nums text-[#181615]">
                  {formatKGS(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Жеткирүү</span>
                <span className="tabular-nums text-[#181615]">
                  {deliveryFee === 0 ? 'Бекер' : formatKGS(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#F2F0EC] text-base font-semibold text-[#181615]">
                <span>Жалпы</span>
                <span className="tabular-nums">{formatKGS(total)}</span>
              </div>
            </div>

            {view === 'cart' ? (
              <button
                type="button"
                onClick={() => setView('checkout')}
                className="w-full py-3.5 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors cursor-pointer"
              >
                Буйрутманы тариздөө · {formatKGS(total)}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors cursor-pointer"
              >
                Буйрутманы тастыктоо · {formatKGS(total)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
