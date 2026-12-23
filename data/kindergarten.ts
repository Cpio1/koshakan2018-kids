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
/*  Группы: название (одинаковое на обоих языках) и ступень по возрасту */
/* ------------------------------------------------------------------ */

export type GroupAccent = "sun" | "sky" | "grass" | "orange";

export type Group = {
  age: number;
  accent: GroupAccent;
  /** Иллюстрации группы: главный предмет и два дополнительных */
  art: { main: string; side: [string, string] };
  name: string;
  /** Ступень: младшая, средняя, старшая, предшкольная */
  stage: Localized;
  ageLabel: Localized;
  description: Localized;
};

export const groups: Group[] = [
  {
    age: 2,
    accent: "sun",
    art: { main: "/images/groups/teddy.webp", side: ["/images/groups/nesting-dolls.webp", "/images/groups/yoyo.webp"] },
    name: "«Айгөлек»",
    stage: { kz: "Кіші топ", ru: "Младшая группа" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Дербестікке алғашқы қадамдар, қоршаған әлеммен танысу, ойын арқылы сөйлеу мен моториканы дамыту.",
      ru: "Первые шаги к самостоятельности, знакомство с окружающим миром, развитие речи и моторики через игру.",
    },
  },
  {
    age: 3,
    accent: "sky",
    art: { main: "/images/groups/balloons.webp", side: ["/images/groups/abc-blocks.webp", "/images/groups/toy-car.webp"] },
    name: "«Балапан»",
    stage: { kz: "Орта топ", ru: "Средняя группа" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Білуге құмарлықты, қарым-қатынасты, қиял мен шығармашылық қабілеттерді дамыту.",
      ru: "Развитие любознательности, общения, воображения и творческих способностей.",
    },
  },
  {
    age: 4,
    accent: "grass",
    art: { main: "/images/groups/palette.webp", side: ["/images/groups/crayon.webp", "/images/groups/framed-picture.webp"] },
    name: "«Еркемай»",
    stage: { kz: "Ересек топ", ru: "Старшая группа" },
    ageLabel: { kz: "жас", ru: "года" },
    description: {
      kz: "Ойлау қабілетін, зейінді, дербестікті және өзара әрекеттесу дағдыларын дамыту.",
      ru: "Развитие мышления, внимания, самостоятельности и навыков взаимодействия.",
    },
  },
  {
    age: 5,
    accent: "orange",
    art: { main: "/images/groups/backpack.webp", side: ["/images/groups/books.webp", "/images/groups/puzzle.webp"] },
    name: "«Күншуақ»",
    stage: { kz: "Мектепалды топ", ru: "Предшкольная группа" },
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
    images: ["/images/nutrition/apple.webp", "/images/nutrition/pear.webp"],
    accent: "sun",
  },
  {
    id: "second-breakfast",
    name: { kz: "Екінші таңғы ас", ru: "Второй завтрак" },
    images: ["/images/nutrition/strawberry.webp", "/images/nutrition/cherries.webp"],
    accent: "grass",
  },
  {
    id: "lunch",
    name: { kz: "Түскі ас", ru: "Обед" },
    images: ["/images/nutrition/tangerine.webp", "/images/nutrition/green-apple.webp"],
    accent: "orange",
  },
  {
    id: "afternoon-snack",
    name: { kz: "Бесін ас", ru: "Полдник" },
    images: ["/images/nutrition/peach.webp", "/images/nutrition/kiwi.webp"],
    accent: "sky",
  },
];
