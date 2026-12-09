export const pages = {
  home: { title: 'Главная', href: './index.html' },
  catalog: { title: 'Каталог', href: './catalog.html' },
  account: { title: 'Личный кабинет', href: './account.html' },
  about: { title: 'О нас', href: './about.html' },
  contacts: { title: 'Контакты', href: './contacts.html' },
};

export const mainNavigation = ['home', 'catalog', 'about', 'contacts'];

const pickupCoordinates = '37.594584,55.800454';

export const contactDetails = {
  address: 'Москва, Складочная ул., 1, стр. 1',
  hours: 'Ежедневно, 10:00–20:00',
  phone: '8 (800) 555-35-35',
  phoneHref: 'tel:+78005553535',
  email: 'contact@frame.shop',
  mapUrl: `https://yandex.ru/maps/?pt=${pickupCoordinates}&z=16&l=map`,
  mapEmbed: `https://yandex.ru/map-widget/v1/?ll=${pickupCoordinates}&pt=${pickupCoordinates},pm2rdm&z=16`,
};
