export type CakeCategory = 'Баары' | 'Классикалык' | 'Мусс торттор' | 'Үлпөт торттору';

export interface WeightOption {
  id: string;
  label: string;
  servings: string;
  price: number;
}

export interface CakeProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<CakeCategory, 'Баары'>;
  availability: string;
  description: string;
  ingredients: string[];
  allergens: string;
  storageNote: string;
  image: string;
  weights: WeightOption[];
}

export interface CustomTierOption {
  id: string;
  label: string;
  tiers: number;
  weightKg: string;
  servings: string;
  basePrice: number;
}

export interface CustomFlavorOption {
  id: string;
  name: string;
  notes: string;
  surcharge: number;
  coreColor: string;
  fillingColor: string;
}

export interface CustomFinishOption {
  id: string;
  name: string;
  description: string;
  surcharge: number;
  frostingHex: string;
  accentHex: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: string;
  weightLabel: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  note?: string;
  isCustom?: boolean;
  customSpecs?: {
    tiers: number;
    flavor: string;
    finish: string;
    inscription?: string;
    deliveryDate?: string;
  };
}

export interface SavedOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  deliveryType: 'delivery' | 'pickup';
  address: string;
  timeSlot: string;
  paymentMethod: 'cash' | 'qr';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_saltanat_cake_1797493381123.jpg';

export const CAKE_PRODUCTS: CakeProduct[] = [
  {
    id: 'pistachio-raspberry',
    slug: 'pistachio-raspberry-entremet',
    name: 'Сицилия фисташкасы & Малина',
    subtitle: 'Зумурут глазурлуу француз мусс торту',
    category: 'Мусс торттор',
    availability: 'Даяр · 2 саатта жеткирүү',
    description:
      'Сицилиянын куурулган фисташкасынан даярдалган жеңил мусс, табигый малина конфиси жана бадам дакуазы. Ар бир кесиминде таттуу менен кычкыл даамдын тең салмактуу гармониясы сакталган.',
    ingredients: [
      'Бронте фисташка пастасы',
      'Жаңы малина конфиси',
      'Мадагаскар ванили',
      'Француз 35% каймак майы',
      'Бадам уну',
    ],
    allergens: 'Жаңгактар, сүт азыктары, жумуртка, глютен',
    storageNote: '+2°C … +5°C температурада 48 саат сакталат',
    image: '/src/assets/images/cake_pistachio_raspberry_1797493380972.jpg',
    weights: [
      { id: '1.5kg', label: '1.5 кг', servings: '8–10 кишилик', price: 4200 },
      { id: '2.5kg', label: '2.5 кг', servings: '14–16 кишилик', price: 6800 },
      { id: '4.0kg', label: '4.0 кг', servings: '22–26 кишилик', price: 10500 },
    ],
  },
  {
    id: 'belgian-truffle',
    slug: 'belgian-dark-truffle',
    name: 'Бельгия кара трюфели',
    subtitle: '70% Callebaut шоколадынан велюр торт',
    category: 'Классикалык',
    availability: 'Даяр · 2 саатта жеткирүү',
    description:
      'Терең какао даамы бар нымдуу шоколад бисквити, эспрессо сиңдирилген катмарлар жана жибектей жумшак кара ганаш. Какао велюр жабуусу жана жаңы кара бүлдүркөн менен кооздолгон.',
    ingredients: [
      'Callebaut 70.5% кара шоколад',
      'Арабика эспрессо экстракты',
      'Алыш-айыл каймак майы',
      'Кара бүлдүркөн',
      'Голландия какаосу',
    ],
    allergens: 'Сүт азыктары, жумуртка, глютен, соя лецитини',
    storageNote: '+2°C … +5°C температурада 72 саат сакталат',
    image: '/src/assets/images/cake_belgian_truffle_1797493381955.jpg',
    weights: [
      { id: '1.5kg', label: '1.5 кг', servings: '8–10 кишилик', price: 3900 },
      { id: '2.5kg', label: '2.5 кг', servings: '14–16 кишилик', price: 6200 },
      { id: '4.0kg', label: '4.0 кг', servings: '22–26 кишилик', price: 9600 },
    ],
  },
  {
    id: 'mountain-honey-caramel',
    slug: 'alpine-honey-caramel',
    name: 'Тоо балы & Туздуу карамель',
    subtitle: 'Жети катмарлуу автордук медовик',
    category: 'Классикалык',
    availability: 'Даяр · 2 саатта жеткирүү',
    description:
      'Суусамырдын таза тоо балынан бышырылган жука алтын түстүү корждор, маскарпоне каймак креми жана деңиз тузу кошулган карамель. Салттуу даамдын заманбап люкс интерпретациясы.',
    ingredients: [
      'Суусамыр тоо балы',
      'Италия маскарпонеси',
      'Флер-де-сель деңиз тузу',
      'Куурулган фундук',
      'Бал момунан тюиль',
    ],
    allergens: 'Бал, жаңгактар, сүт азыктары, жумуртка, глютен',
    storageNote: '+2°C … +6°C температурада 72 саат сакталат',
    image: '/src/assets/images/cake_honey_caramel_1797493380915.jpg',
    weights: [
      { id: '1.5kg', label: '1.5 кг', servings: '8–10 кишилик', price: 3400 },
      { id: '2.5kg', label: '2.5 кг', servings: '14–16 кишилик', price: 5400 },
      { id: '4.0kg', label: '4.0 кг', servings: '22–26 кишилик', price: 8400 },
    ],
  },
  {
    id: 'madagascar-berry-vanilla',
    slug: 'madagascar-vanilla-berry',
    name: 'Мадагаскар ванили & Кулпунай',
    subtitle: 'Жеңил шантильи креми менен мөмөлүү торт',
    category: 'Мусс торттор',
    availability: 'Даяр · 2 саатта жеткирүү',
    description:
      'Табигый ваниль сабагынан жасалган абадай жеңил бисквит, бышкан кулпунай жана көк карагат компотеси, назик пломбир даамындагы шантильи креми менен.',
    ingredients: [
      'Бурбон ваниль сабагы',
      'Жаңы кулпунай & көк карагат',
      'Табигый сүт каймагы',
      'Органикалык фермер жумурткасы',
    ],
    allergens: 'Сүт азыктары, жумуртка, глютен',
    storageNote: '+2°C … +4°C температурада 36 саат сакталат',
    image: '/src/assets/images/cake_berry_vanilla_1797493381906.jpg',
    weights: [
      { id: '1.5kg', label: '1.5 кг', servings: '8–10 кишилик', price: 3600 },
      { id: '2.5kg', label: '2.5 кг', servings: '14–16 кишилик', price: 5800 },
      { id: '4.0kg', label: '4.0 кг', servings: '22–26 кишилик', price: 8900 },
    ],
  },
  {
    id: 'royal-pearl-wedding',
    slug: 'royal-pearl-wedding-cake',
    name: 'Ак Бермет · Үлпөт салтанаты',
    subtitle: 'Кол менен жасалган вафли гүлдүү 3 кабат торт',
    category: 'Үлпөт торттору',
    availability: '48 саат мурда буйрутма',
    description:
      'Салтанаттуу үлпөт тойлор жана юбилейлер үчүн скульптуралык үч кабат торт. Ички кабаттардын даамын жеке даам татуу учурунда тандай аласыз.',
    ingredients: [
      'Вафли кагазынан кол гүлдөр',
      'Италия меренга креми',
      'Бельгия ак шоколады',
      'Фисташка же малина начинкасы',
    ],
    allergens: 'Талапка жараша глютенсиз же жаңгаксыз жасалат',
    storageNote: 'Салтанат залына атайын муздаткыч унаа менен жеткирилет',
    image: '/src/assets/images/cake_wedding_pearl_1797493382465.jpg',
    weights: [
      { id: '6.0kg', label: '6.0 кг (2 кабат)', servings: '35–40 кишилик', price: 18500 },
      { id: '9.0kg', label: '9.0 кг (3 кабат)', servings: '55–65 кишилик', price: 27000 },
      { id: '14.0kg', label: '14.0 кг (Гранд)', servings: '85–100 кишилик', price: 39500 },
    ],
  },
];

export const CUSTOM_TIERS: CustomTierOption[] = [
  {
    id: 'tier-1',
    label: '1 кабат · Камералык кече',
    tiers: 1,
    weightKg: '2.0 кг',
    servings: '10–12 конок',
    basePrice: 4500,
  },
  {
    id: 'tier-2',
    label: '2 кабат · Салтанаттуу кече',
    tiers: 2,
    weightKg: '4.5 кг',
    servings: '24–30 конок',
    basePrice: 11200,
  },
  {
    id: 'tier-3',
    label: '3 кабат · Үлпөт же юбилей',
    tiers: 3,
    weightKg: '8.0 кг',
    servings: '45–55 конок',
    basePrice: 21500,
  },
];

export const CUSTOM_FLAVORS: CustomFlavorOption[] = [
  {
    id: 'pistachio-cherry',
    name: 'Фисташка & Алча конфи',
    notes: 'Сицилия жаңгагы, кычкыл алча, крем-чиз',
    surcharge: 900,
    coreColor: '#C5D1B8',
    fillingColor: '#7F1D2B',
  },
  {
    id: 'belgian-choco-hazelnut',
    name: 'Кара шоколад & Пралине',
    notes: 'Callebaut 70%, куурулган фундук, карамель',
    surcharge: 700,
    coreColor: '#4A2E23',
    fillingColor: '#A67B5B',
  },
  {
    id: 'vanilla-strawberry',
    name: 'Мадагаскар ванили & Кулпунай',
    notes: 'Бурбон ванили, жаңы кулпунай, маскарпоне',
    surcharge: 400,
    coreColor: '#F3E7D3',
    fillingColor: '#B83344',
  },
  {
    id: 'honey-salted-caramel',
    name: 'Тоо балы & Деңиз карамели',
    notes: 'Суусамыр балы, каймак крем, туздуу карамель',
    surcharge: 0,
    coreColor: '#D6A86E',
    fillingColor: '#F5EFE6',
  },
];

export const CUSTOM_FINISHES: CustomFinishOption[] = [
  {
    id: 'ivory-meringue',
    name: 'Ак мрамор меренгасы',
    description: 'Тегиз жибектей жабуу, алтын жалбыракчалар',
    surcharge: 0,
    frostingHex: '#F7F3EC',
    accentHex: '#C5A059',
  },
  {
    id: 'cocoa-velour',
    name: 'Шоколад велюр',
    description: 'Мат какао каптоо, жаңы мөмөлөр',
    surcharge: 600,
    frostingHex: '#3D2720',
    accentHex: '#C5A059',
  },
  {
    id: 'pearl-botanical',
    name: 'Ак гүлдөр & Бермет',
    description: 'Вафли гүлдөр жана бермет декору',
    surcharge: 1400,
    frostingHex: '#FCFAF6',
    accentHex: '#D8CFC2',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Кызыбыздын тушоо тоюна «Ак Бермет» тортун буйрутма кылдык. 60 коноктун баары таттуунун жеңилдигине суктанышты — майлуу эмес, даамы абдан таза экен.',
    author: 'Айзада Молдобекова',
    role: 'Үй-бүлөлүк салтанат, Бишкек',
  },
  {
    id: 't2',
    quote:
      'Компаниябыздын 10 жылдык кечесине 2 кабаттуу тортту 48 саатта даярдап, муздак унаа менен так убагында жеткирип беришти. Логотибибиз да назик түшүрүлгөн.',
    author: 'Эрлан Тентимишов',
    role: 'Башкы директор, Nomad Capital',
  },
  {
    id: 't3',
    quote:
      '«Сицилия фисташкасы» биздин ар бир үй-бүлөлүк майрамдын салтына айланды. Бишкекте мындай деңгээлдеги нукура француз муссун табуу сейрек.',
    author: 'Бегимай Сатыбалдиева',
    role: 'Архитектор, туруктуу кардар',
  },
];

export function formatKGS(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} сом`;
}
