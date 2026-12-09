export const products = [
  {
    id: "keychron-v2-max",
    name: "Keychron V2 Max",
    layout: "65%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 10990,
    discount: 8,
    stock: 9,
    hotSwap: true,
    description: "Компактная модель со стрелками и поворотным регулятором. Раскладку можно настроить через QMK.",
    imageAlt: "Keychron V2 Max с синими кейкапами, красным Enter и ручкой громкости",
    reviews: [
      { name: "Ирина", rating: 5, text: "Стрелки на месте, а справа освободилось место для мыши." },
      { name: "Денис", rating: 4, text: "К расположению Delete пришлось привыкнуть." },
    ],
  },
  {
    id: "epomaker-aula-f75",
    name: "AULA F75",
    layout: "75%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 8990,
    discount: 10,
    stock: 7,
    hotSwap: true,
    description: "Компактная клавиатура с регулятором громкости и мягким креплением платы gasket mount.",
    imageAlt: "Белая AULA F75 с радужной подсветкой и тёмными стрелками",
    reviews: [
      { name: "Лена", rating: 5, text: "Клавиши нажимаются мягко, удобно печатать длинные тексты." },
      { name: "Максим", rating: 4, text: "Ручка громкости удобная, но индикаторы хотелось бы видеть ярче." },
      { name: "Олег", rating: 5, text: "Беспроводное подключение удобно для рабочего стола." },
    ],
  },
  {
    id: "keychron-q1-max",
    name: "Keychron Q1 Max",
    layout: "75%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 21990,
    discount: 0,
    stock: 3,
    hotSwap: true,
    description: "Фрезерованный алюминиевый корпус, двойное крепление gasket mount и настройка через QMK.",
    imageAlt: "Keychron Q1 Max с белыми и чёрными клавишами и бирюзовым Enter",
    reviews: [
      { name: "Антон", rating: 5, text: "Тяжёлый корпус устойчиво стоит на столе." },
      { name: "Дарья", rating: 4, text: "Раскладка удобно настраивается, но для поездок корпус тяжеловат." },
    ],
  },
  {
    id: "epomaker-ajazz-ak820-pro",
    name: "Ajazz AK820 Pro",
    layout: "75%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 7490,
    discount: 7,
    stock: 5,
    hotSwap: true,
    description: "Компактная модель с цветным экраном и поворотным регулятором рядом с функциональным рядом.",
    imageAlt: "Ajazz AK820 Pro с жёлтым пробелом и тёмным корпусом",
    reviews: [
      { name: "Сергей", rating: 5, text: "Понравились компактный корпус и ручка громкости." },
      { name: "Мила", rating: 4, text: "На экране удобно проверять режим подключения." },
    ],
  },
  {
    id: "keychron-v1-max",
    name: "Keychron V1 Max",
    layout: "75%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 11990,
    discount: 10,
    stock: 6,
    hotSwap: true,
    description: "Функциональный ряд и стрелки в компактном корпусе. У клавиш колпачки из PBT двойного литья.",
    imageAlt: "Keychron V1 Max с синими клавишами, красным Enter и верхним F-рядом",
    reviews: [
      { name: "Нина", rating: 5, text: "Функциональный ряд остался на месте, хотя корпус компактный." },
      { name: "Павел", rating: 4, text: "Печатать удобно, но с настройкой раскладки разобрался не сразу." },
    ],
  },
  {
    id: "epomaker-galaxy70",
    name: "Epomaker Galaxy70",
    layout: "75%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 12990,
    discount: 0,
    stock: 4,
    hotSwap: true,
    description: "Алюминиевый корпус и регулятор громкости в компактной раскладке с функциональным рядом.",
    imageAlt: "Светлая Epomaker Galaxy70 с серыми клавишами и бежевым пробелом",
    reviews: [
      { name: "Роман", rating: 5, text: "Корпус ощущается прочным, регулятор работает чётко." },
      { name: "Анна", rating: 4, text: "Размер подошёл для маленького стола, для переноски хотелось бы полегче." },
    ],
  },
  {
    id: "keychron-v3-max",
    name: "Keychron V3 Max",
    layout: "80%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 12990,
    discount: 0,
    stock: 8,
    hotSwap: true,
    description: "Раскладка TKL с раздельными блоками стрелок и навигации. Назначения клавиш меняются через QMK.",
    imageAlt: "Keychron V3 Max с синими клавишами и отдельным блоком стрелок",
    reviews: [
      { name: "Лев", rating: 5, text: "Привычный блок навигации, переучиваться не пришлось." },
      { name: "Ольга", rating: 4, text: "Удобная модель для работы, хотя на маленьком столе занимает много места." },
    ],
  },
  {
    id: "keychron-q3-max",
    name: "Keychron Q3 Max",
    layout: "80%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 23990,
    discount: 5,
    stock: 0,
    hotSwap: true,
    description: "Модель TKL в алюминиевом корпусе с двойным креплением gasket mount.",
    imageAlt: "Keychron Q3 Max с белыми клавишами и бирюзовыми Esc и Enter",
    reviews: [
      { name: "Илья", rating: 5, text: "Понравились плотный корпус и привычная раскладка TKL." },
      { name: "Александра", rating: 4, text: "Удобна для ежедневной работы, но корпус довольно тяжёлый." },
    ],
  },
  {
    id: "epomaker-rt100",
    name: "Epomaker RT100",
    layout: "96%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 12490,
    discount: 0,
    stock: 2,
    hotSwap: true,
    description: "Клавиатура в ретростиле с цифровым блоком и съёмным мини-дисплеем.",
    imageAlt: "Тёмная Epomaker RT100 с цифровым блоком рядом с ноутбуком",
    reviews: [
      { name: "Вера", rating: 5, text: "Нравится ретрооформление, цифровой блок пригодился для таблиц." },
      { name: "Артём", rating: 4, text: "Мини-дисплей интересный, хотя в работе пользуюсь им редко." },
    ],
  },
  {
    id: "keychron-v5-max",
    name: "Keychron V5 Max",
    layout: "96%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 13990,
    discount: 0,
    stock: 5,
    hotSwap: true,
    description: "Цифровой блок и функциональный ряд в более узком корпусе, чем у полноразмерных моделей.",
    imageAlt: "Keychron V5 Max с синими клавишами и плотным цифровым блоком",
    reviews: [
      { name: "Мария", rating: 5, text: "На столе поместилась клавиатура с цифровым блоком." },
      { name: "Тимур", rating: 4, text: "К плотному расположению стрелок нужно привыкнуть." },
    ],
  },
  {
    id: "epomaker-aula-f99",
    name: "AULA F99",
    layout: "96%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 10490,
    discount: 10,
    stock: 6,
    hotSwap: true,
    description: "Модель на 99 клавиш с цифровым блоком и мягким креплением платы gasket mount.",
    imageAlt: "Светло-серая AULA F99 с чёрным пробелом и цифровым блоком",
    reviews: [
      { name: "Игорь", rating: 5, text: "Удобно чередовать работу с текстом и числами." },
      { name: "Жанна", rating: 4, text: "К компактному цифровому блоку привыкла не сразу." },
    ],
  },
  {
    id: "keychron-v6-max",
    name: "Keychron V6 Max",
    layout: "100%",
    connection: ["USB-C", "Bluetooth", "2,4 ГГц"],
    price: 14990,
    discount: 0,
    stock: 0,
    hotSwap: true,
    description: "Полноразмерная модель с отдельными блоками навигации и цифр, а также поворотным регулятором.",
    imageAlt: "Keychron V6 Max с синими клавишами и отдельным цифровым блоком",
    reviews: [
      { name: "Алексей", rating: 5, text: "Все привычные клавиши на своих местах, удобно для таблиц." },
      { name: "София", rating: 4, text: "Для полноразмерной раскладки нужен широкий стол." },
    ],
  },
  {
    id: "keychron-c3-pro",
    name: "Keychron C3 Pro",
    layout: "80%",
    connection: ["USB-C"],
    price: 4990,
    discount: 0,
    stock: 5,
    hotSwap: false,
    description: "Проводная клавиатура TKL с красной подсветкой и настройкой раскладки через QMK и VIA.",
    imageAlt: "Чёрная Keychron C3 Pro с красными Esc, Enter и пробелом",
    reviews: [
      { name: "Виктор", rating: 5, text: "Подключил по кабелю и начал работать." },
      { name: "Юлия", rating: 4, text: "Удобно переназначать клавиши, красная подсветка на любителя." },
    ],
  },
  {
    id: "keychron-k2-v2",
    name: "Keychron K2 V2 Hot-swap",
    layout: "75%",
    connection: ["USB-C", "Bluetooth"],
    price: 7990,
    discount: 0,
    stock: 4,
    hotSwap: true,
    description: "Компактная модель со сменными переключателями Gateron. По Bluetooth можно подключить до трёх устройств.",
    imageAlt: "Крупный план красных переключателей Keychron K2 V2 под снятыми кейкапами",
    reviews: [
      { name: "Кирилл", rating: 5, text: "Удобно переключаться по Bluetooth между ноутбуком и планшетом." },
      { name: "Екатерина", rating: 4, text: "Всё нужное поместилось в компактном корпусе, но он высоковат для меня." },
    ],
  },
];

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price) {
  return currency.format(price);
}

export function calculateDiscount(price, percent) {
  return Math.round(price * percent) / 100;
}

export function getProductStock(product) {
  if (product.stock <= 0) return 'Нет в наличии';
  return product.stock < 5 ? 'Мало в наличии' : 'В наличии';
}

export function describeProduct(product) {
  const features = [product.layout, product.connection.join(', ')];
  if (product.hotSwap) features.push('Hot-swap');
  return features.join(' - ');
}
