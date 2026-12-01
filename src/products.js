export const products = [
  {
    id: "keychron-v2-max",
    name: "Keychron V2 Max",
    layout: "65%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 10990,
    discount: 0,
    stock: 9,
    hotSwap: true,
    description: "Компактная модель со стрелками и поворотным регулятором. Раскладку можно настроить через QMK.",
    imageAlt: "Клавиатура Keychron V2 Max",
  },
  {
    id: "epomaker-aula-f75",
    name: "AULA F75",
    layout: "75%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 8990,
    discount: 10,
    stock: 7,
    hotSwap: true,
    description: "Компактная клавиатура с регулятором громкости и мягким креплением платы gasket mount.",
    imageAlt: "Клавиатура AULA F75",
  },
  {
    id: "keychron-q1-max",
    name: "Keychron Q1 Max",
    layout: "75%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 21990,
    discount: 0,
    stock: 3,
    hotSwap: true,
    description: "Фрезерованный алюминиевый корпус, двойное крепление gasket mount и настройка через QMK.",
    imageAlt: "Клавиатура Keychron Q1 Max",
  },
  {
    id: "epomaker-ajazz-ak820-pro",
    name: "Ajazz AK820 Pro",
    layout: "75%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 7490,
    discount: 0,
    stock: 5,
    hotSwap: true,
    description: "Компактная модель с цветным экраном и поворотным регулятором рядом с функциональным рядом.",
    imageAlt: "Клавиатура Ajazz AK820 Pro",
  },
  {
    id: "keychron-v1-max",
    name: "Keychron V1 Max",
    layout: "75%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 11990,
    discount: 10,
    stock: 6,
    hotSwap: true,
    description: "Функциональный ряд и стрелки в компактном корпусе. У клавиш колпачки из PBT двойного литья.",
    imageAlt: "Клавиатура Keychron V1 Max",
  },
  {
    id: "epomaker-galaxy70",
    name: "Epomaker Galaxy70",
    layout: "75%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 12990,
    discount: 0,
    stock: 4,
    hotSwap: true,
    description: "Алюминиевый корпус и регулятор громкости в компактной раскладке с функциональным рядом.",
    imageAlt: "Клавиатура Epomaker Galaxy70",
  },
  {
    id: "keychron-v3-max",
    name: "Keychron V3 Max",
    layout: "80%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 12990,
    discount: 0,
    stock: 8,
    hotSwap: true,
    description: "Раскладка TKL с раздельными блоками стрелок и навигации. Назначения клавиш меняются через QMK.",
    imageAlt: "Клавиатура Keychron V3 Max",
  },
  {
    id: "keychron-q3-max",
    name: "Keychron Q3 Max",
    layout: "80%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 23990,
    discount: 5,
    stock: 0,
    hotSwap: true,
    description: "Модель TKL в алюминиевом корпусе с двойным креплением gasket mount.",
    imageAlt: "Клавиатура Keychron Q3 Max",
  },
  {
    id: "epomaker-rt100",
    name: "Epomaker RT100",
    layout: "96%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 12490,
    discount: 0,
    stock: 2,
    hotSwap: true,
    description: "Клавиатура в ретростиле с цифровым блоком и съёмным мини-дисплеем.",
    imageAlt: "Клавиатура Epomaker RT100",
  },
  {
    id: "keychron-v5-max",
    name: "Keychron V5 Max",
    layout: "96%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 13990,
    discount: 0,
    stock: 5,
    hotSwap: true,
    description: "Цифровой блок и функциональный ряд в более узком корпусе, чем у полноразмерных моделей.",
    imageAlt: "Клавиатура Keychron V5 Max",
  },
  {
    id: "epomaker-aula-f99",
    name: "AULA F99",
    layout: "96%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 10490,
    discount: 10,
    stock: 6,
    hotSwap: true,
    description: "Модель на 99 клавиш с цифровым блоком и мягким креплением платы gasket mount.",
    imageAlt: "Клавиатура AULA F99",
  },
  {
    id: "keychron-v6-max",
    name: "Keychron V6 Max",
    layout: "100%",
    connection: "USB-C, Bluetooth, 2,4 ГГц",
    price: 14990,
    discount: 0,
    stock: 0,
    hotSwap: true,
    description: "Полноразмерная модель с отдельными блоками навигации и цифр, а также поворотным регулятором.",
    imageAlt: "Клавиатура Keychron V6 Max",
  }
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
  const features = [product.layout, product.connection];
  if (product.hotSwap) features.push('Hot-swap');
  return features.join(' - ');
}
