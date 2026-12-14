export type Service = {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  featured?: boolean;
};

export type Master = {
  id: string;
  name: string;
  role: string;
  specialization: string;
  image: string;
  position: string;
};

export type GalleryItem = {
  id: string;
  src: string;
  caption: string;
  tag: string;
  span: string;
};

export const PHONE = "+7 (982) 344-33-19";
export const PHONE_HREF = "tel:+79823443319";
export const ADDRESS = "Челябинская обл., Копейск, ул. Калинина, 15";
export const MAPS_URL =
  "https://yandex.ru/maps/org/zevs/74826128252/";

export const NAV = [
  { label: "Услуги", href: "#services" },
  { label: "Мастера", href: "#masters" },
  { label: "Галерея", href: "#gallery" },
  { label: "Контакты", href: "#contacts" },
];

export const SERVICES: Service[] = [
  {
    id: "haircut",
    name: "Мужская стрижка",
    description:
      "Консультация мастера, мытьё головы, стрижка и укладка. Форма подбирается под ваш тип волос и характер.",
    duration: "60 мин",
    price: "2 000 ₽",
    featured: true,
  },
  {
    id: "clipper",
    name: "Стрижка машинкой",
    description: "Аккуратная форма, чистые фейды и понятный результат.",
    duration: "30 мин",
    price: "1 200 ₽",
  },
  {
    id: "beard",
    name: "Моделирование бороды",
    description: "Форма, линии и уход — под ваш стиль и особенность роста.",
    duration: "30 мин",
    price: "1 200 ₽",
  },
  {
    id: "combo",
    name: "Стрижка + борода",
    description: "Комплексный образ для мужчин: волосы, борода, финальная укладка.",
    duration: "90 мин",
    price: "3 000 ₽",
  },
  {
    id: "kids",
    name: "Детская стрижка",
    description: "Спокойный темп, понятный разговор и аккуратный результат.",
    duration: "45 мин",
    price: "1 200 ₽",
  },
];

export const MASTERS: Master[] = [
  {
    id: "master-1",
    name: "Алексей",
    role: "Барбер",
    specialization: "Классика и тактические стрижки",
    image: `${import.meta.env.BASE_URL}images/master-1.jpg`,
    position: "50% 28%",
  },
  {
    id: "master-2",
    name: "Даниил",
    role: "Барбер",
    specialization: "Фейды, камуфляж и работа с бородой",
    image: `${import.meta.env.BASE_URL}images/master-2.jpg`,
    position: "50% 25%",
  },
  {
    id: "master-3",
    name: "Максим",
    role: "Барбер",
    specialization: "Ножницы, форма длины и укладка",
    image: `${import.meta.env.BASE_URL}images/master-3.jpg`,
    position: "50% 30%",
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    src: `${import.meta.env.BASE_URL}images/gallery-1.jpg`,
    caption: "Классическая форма",
    tag: "Стрижка",
    span: "col-span-2 row-span-2 md:col-span-2 md:row-span-2",
  },
  {
    id: "g2",
    src: `${import.meta.env.BASE_URL}images/gallery-2.jpg`,
    caption: "Чёткий контур",
    tag: "Детали",
    span: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
  },
  {
    id: "g3",
    src: `${import.meta.env.BASE_URL}images/gallery-3.jpg`,
    caption: "Текстура и посадка",
    tag: "Укладка",
    span: "col-span-1 row-span-2 md:col-span-1 md:row-span-2",
  },
  {
    id: "g4",
    src: `${import.meta.env.BASE_URL}images/gallery-4.jpg`,
    caption: "Работа с бородой",
    tag: "Форма",
    span: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
  },
  {
    id: "g5",
    src: `${import.meta.env.BASE_URL}images/gallery-5.jpg`,
    caption: "Детали фейда",
    tag: "Фейд",
    span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1",
  },
  {
    id: "g6",
    src: `${import.meta.env.BASE_URL}images/gallery-6.jpg`,
    caption: "Атмосфера барбершопа",
    tag: "Интерьер",
    span: "col-span-2 row-span-1 md:col-span-2 md:row-span-1",
  },
];

export const TIME_SLOTS = [
  "10:00",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
  "20:00",
];
