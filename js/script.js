const categoryLabels = {
  plants: "Комнатные растения",
  pots: "Кашпо и горшки",
  soil: "Грунты и удобрения",
  tools: "Инструменты и уход",
};

const products = [
  {
    id: 1,
    name: "Монстера делициоза",
    category: "plants",
    description: "Тропическое растение с крупными резными листьями.",
    price: 2490,
    image: "./assets/images/product-01.webp",
    light: "Яркий рассеянный свет",
    watering: "После подсыхания верхнего слоя грунта",
    difficulty: "Средняя",
  },
  {
    id: 2,
    name: "Замиокулькас",
    category: "plants",
    description: "Неприхотливое растение с плотными глянцевыми листьями.",
    price: 1890,
    image: "./assets/images/product-02.webp",
    light: "Рассеянный свет или полутень",
    watering: "После полного подсыхания грунта",
    difficulty: "Лёгкая",
  },
  {
    id: 3,
    name: "Сансевиерия",
    category: "plants",
    description: "Стильное растение с вертикальными мечевидными листьями.",
    price: 1290,
    image: "./assets/images/product-03.webp",
    light: "От полутени до яркого рассеянного света",
    watering: "После полного просыхания грунта",
    difficulty: "Лёгкая",
  },

  {
    id: 4,
    name: "Керамическое кашпо Terra",
    category: "pots",
    description: "Минималистичное кашпо из матовой керамики.",
    price: 1490,
    image: "./assets/images/product-04.webp",
  },
  {
    id: 5,
    name: "Минималистичный горшок",
    category: "pots",
    description: "Лаконичный горшок для небольших комнатных растений.",
    price: 1190,
    image: "./assets/images/product-05.webp",
  },
  {
    id: 6,
    name: "Подвесное кашпо",
    category: "pots",
    description: "Декоративное кашпо для создания зелёных композиций.",
    price: 890,
    image: "./assets/images/product-06.webp",
  },

  {
    id: 7,
    name: "Универсальный грунт",
    category: "soil",
    description: "Питательная почвенная смесь для комнатных растений.",
    price: 590,
    image: "./assets/images/product-07.webp",
  },
  {
    id: 8,
    name: "Перлит для растений",
    category: "soil",
    description: "Минеральная добавка для улучшения структуры грунта.",
    price: 390,
    image: "./assets/images/product-08.webp",
  },
  {
    id: 9,
    name: "Жидкое удобрение",
    category: "soil",
    description: "Универсальная подкормка для домашних растений.",
    price: 450,
    image: "./assets/images/product-09.webp",
  },

  {
    id: 10,
    name: "Секатор для растений",
    category: "tools",
    description: "Компактный инструмент для аккуратной обрезки.",
    price: 790,
    image: "./assets/images/product-10.webp",
  },
  {
    id: 11,
    name: "Пульверизатор",
    category: "tools",
    description: "Удобный распылитель для ухода за растениями.",
    price: 490,
    image: "./assets/images/product-11.webp",
  },
  {
    id: 12,
    name: "Набор инструментов для ухода",
    category: "tools",
    description: "Комплект инструментов для пересадки и ухода.",
    price: 990,
    image: "./assets/images/product-12.webp",
  },
];

const linksContainerNode = document.getElementById("links-container");

console.log(Object.entries(categoryLabels))

const updateCategories = () => {
  for (const [category, label] of Object.entries(categoryLabels)) {
    const categoryButton = document.createElement(`button`)
    categoryButton.textContent = label
    categoryButton.type = "button"
    categoryButton.setAttribute("data-category", category);
    linksContainerNode.append(categoryButton)
  }
};

updateCategories()