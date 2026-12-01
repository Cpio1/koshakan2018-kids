/**
 * Основная информация о детском саде «Қошақан-2018».
 * Все контакты и факты хранятся только здесь — компоненты берут данные из этого файла.
 */

export type Lang = "kz" | "ru";
export type Localized<T = string> = Record<Lang, T>;

export const kindergarten = {
  name: {
    kz: "ЖШС «Қошақан-2018» бөбекжай балабақшасы",
    ru: "ТОО «Қошақан-2018» ясли-сад",
  } satisfies Localized,
  shortName: "Қошақан-2018",
  legalForm: { kz: "ЖШС", ru: "ТОО" } satisfies Localized,
  kind: { kz: "бөбекжай балабақшасы", ru: "ясли-сад" } satisfies Localized,

  address: {
    kz: "Еңбекшіқазақ ауданы, Ават ауылы, Кульжинская трасса 33/2",
    ru: "Енбекшиказахский район, село Ават, Кульжинская трасса 33/2",
  } satisfies Localized,
  /** Строка поиска для карты — координаты не используются */
  mapQuery: "Енбекшиказахский район, село Ават, Кульжинская трасса 33/2",

  phone: {
    display: "+7 771 282 47 18",
    tel: "tel:+77712824718",
    whatsapp: "https://wa.me/77712824718",
  },
  instagram: {
    handle: "@sadik.koshakan2018baiterek",
    url: "https://www.instagram.com/sadik.koshakan2018baiterek/",
  },

  hours: "07:30–18:00",
  ages: [2, 3, 4, 5] as const,
  groupsCount: 4,
  mealsPerDay: 4,
} as const;

export const mapLinks = {
  view: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(kindergarten.mapQuery)}`,
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(kindergarten.mapQuery)}&z=15&output=embed`,
};

/* ------------------------------------------------------------------ */
/*  Группы. Официальные названия групп не предоставлены — используются */
/*  нейтральные обозначения по возрасту.                               */
/* ------------------------------------------------------------------ */

export type GroupAccent = "sun" | "sky" | "grass" | "orange";

export type Group = {
  age: number;
  accent: GroupAccent;
  /** Иллюстрация: барашек + предмет */
  mascot: "ewe" | "ram";
  prop: string;
  name: Localized;
  ageLabel: Localized;
  description: Localized;
};

export const groups: Group[] = [
  {
    age: 2,
    accent: "sun",
    mascot: "ewe",
    prop: "/images/decorations/butterfly.webp",
    name: { kz: "2 жас тобы", ru: "Группа 2 лет" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Дербестікке алғашқы қадамдар, қоршаған әлеммен танысу, ойын арқылы сөйлеу мен моториканы дамыту.",
      ru: "Первые шаги к самостоятельности, знакомство с окружающим миром, развитие речи и моторики через игру.",
    },
  },
  {
    age: 3,
    accent: "sky",
    mascot: "ewe",
    prop: "/images/decorations/tulip.webp",
    name: { kz: "3 жас тобы", ru: "Группа 3 лет" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Білуге құмарлықты, қарым-қатынасты, қиял мен шығармашылық қабілеттерді дамыту.",
      ru: "Развитие любознательности, общения, воображения и творческих способностей.",
    },
  },
  {
    age: 4,
    accent: "grass",
    mascot: "ram",
    prop: "/images/groups/books.webp",
    name: { kz: "4 жас тобы", ru: "Группа 4 лет" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Ойлау қабілетін, зейінді, дербестікті және өзара әрекеттесу дағдыларын дамыту.",
      ru: "Развитие мышления, внимания, самостоятельности и навыков взаимодействия.",
    },
  },
  {
    age: 5,
    accent: "orange",
    mascot: "ram",
    prop: "/images/groups/backpack.webp",
    name: { kz: "5 жас тобы", ru: "Группа 5 лет" },
    ageLabel: { kz: "жас", ru: "лет" },
    description: {
      kz: "Танымдық қабілеттерді, жауапкершілікті және әрі қарай оқуға қажетті дағдыларды дамыту.",
      ru: "Развитие познавательных способностей, ответственности и навыков, необходимых для дальнейшего обучения.",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Питание: 4 приёма пищи. Названия — предварительные; их можно        */
/*  изменить здесь после получения точного расписания.                  */
/*  Изображения — декоративные иллюстрации, а не меню детского сада.    */
/* ------------------------------------------------------------------ */

export type Meal = {
  id: string;
  name: Localized;
  images: [string, string];
  accent: GroupAccent;
};

export const meals: Meal[] = [
  {
    id: "breakfast",
    name: { kz: "Таңғы ас", ru: "Завтрак" },
    images: ["/images/nutrition/porridge.webp", "/images/nutrition/milk.webp"],
    accent: "sun",
  },
  {
    id: "second-breakfast",
    name: { kz: "Екінші таңғы ас", ru: "Второй завтрак" },
    images: ["/images/nutrition/apple.webp", "/images/nutrition/banana.webp"],
    accent: "grass",
  },
  {
    id: "lunch",
    name: { kz: "Түскі ас", ru: "Обед" },
    images: ["/images/nutrition/soup.webp", "/images/nutrition/bread.webp"],
    accent: "orange",
  },
  {
    id: "afternoon-snack",
    name: { kz: "Бесін ас", ru: "Полдник" },
    images: ["/images/nutrition/pancakes.webp", "/images/nutrition/teapot.webp"],
    accent: "sky",
  },
];
