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
    image: "./assets/images/1.jpg",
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
    image: "./assets/images/2.jpg",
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
    image: "./assets/images/3.jpg",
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
    image: "./assets/images/4.jpg",
  },
  {
    id: 5,
    name: "Минималистичный горшок",
    category: "pots",
    description: "Лаконичный горшок для небольших комнатных растений.",
    price: 1190,
    image: "./assets/images/5.jpg",
  },
  {
    id: 6,
    name: "Подвесное кашпо",
    category: "pots",
    description: "Декоративное кашпо для создания зелёных композиций.",
    price: 890,
    image: "./assets/images/6.jpg",
  },

  {
    id: 7,
    name: "Универсальный грунт",
    category: "soil",
    description: "Питательная почвенная смесь для комнатных растений.",
    price: 590,
    image: "./assets/images/7.jpg",
  },
  {
    id: 8,
    name: "Перлит для растений",
    category: "soil",
    description: "Минеральная добавка для улучшения структуры грунта.",
    price: 390,
    image: "./assets/images/8.jpg",
  },
  {
    id: 9,
    name: "Жидкое удобрение",
    category: "soil",
    description: "Универсальная подкормка для домашних растений.",
    price: 450,
    image: "./assets/images/9.jpg",
  },

  {
    id: 10,
    name: "Секатор для растений",
    category: "tools",
    description: "Компактный инструмент для аккуратной обрезки.",
    price: 790,
    image: "./assets/images/10.jpg",
  },
  {
    id: 11,
    name: "Пульверизатор",
    category: "tools",
    description: "Удобный распылитель для ухода за растениями.",
    price: 490,
    image: "./assets/images/11.jpg",
  },
  {
    id: 12,
    name: "Набор инструментов для ухода",
    category: "tools",
    description: "Комплект инструментов для пересадки и ухода.",
    price: 990,
    image: "./assets/images/12.jpg",
  },
];

const linksContainerNode = document.getElementById("links-container");
const selectFilter = document.getElementById("selectFilter");
const catalogNode = document.querySelector(".catalog");
const catalogInputNode = document.querySelector("#catalogInput");
const selectSort = document.getElementById("selectSort");
const cartBtn = document.getElementById("cartBtn");
const cartContainer = document.querySelector(".cart-container");
const cartHeaderCount = document.getElementById("cart-header-count");

let selectedCategory = "all";
let searchQuery = "";
let selectedSort = "default";
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartIsOpen = false;

const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const updateCategories = () => {
  for (const [category, label] of Object.entries(categoryLabels)) {
    const categoryButton = document.createElement(`a`);
    categoryButton.textContent = label;
    categoryButton.href = "#catalog";
    categoryButton.setAttribute("data-category", category);
    linksContainerNode.append(categoryButton);
    const filterOption = document.createElement(`option`);
    filterOption.textContent = label;
    filterOption.value = category;
    selectFilter.appendChild(filterOption);

    categoryButton.addEventListener("click", () => {
      searchQuery = "";
      selectedSort = "default";
      selectedCategory = category;
      catalogInputNode.value = "";
      selectSort.value = "default";
      selectFilter.value = category;
      filterProducts();
    });
  }
};

const cartLength = () => {
  let val = 0;
  for (const el of cart) {
    val += Number(el.quantity);
  }
  return val;
};

if (cartLength() > 0) {
  cartHeaderCount.style.display = "flex";
  cartHeaderCount.textContent = cartLength();
}

const toCart = (id) => {
  const cartItem = cart.find((product) => product.id === id);
  cartItem
    ? cartItem.quantity++
    : cart.push({
        ...products.find((product) => product.id === id),
        quantity: 1,
      });
  cartHeaderCount.style.display = "flex";
  updateCart();
  saveCart();
  cartHeaderCount.textContent = cartLength();
};

const updateCatalog = (items) => {
  catalogNode.innerHTML = ``;
  for (const product of items) {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardTop = document.createElement("div");
    cardTop.classList.add("card-top");

    const image = document.createElement("img");
    image.src = product.image;

    const name = document.createElement("h3");
    name.classList.add("card-name");
    name.textContent = product.name;

    if (product.difficulty) {
      const difficulty = document.createElement("p");
      difficulty.classList.add("card-difficulty");
      if (product.difficulty === "Лёгкая") {
        difficulty.classList.add("card-difficulty-green");
      } else if (product.difficulty === "Средняя") {
        difficulty.classList.add("card-difficulty-yellow");
      } else if (product.difficulty === "Сложная") {
        difficulty.classList.add("card-difficulty-red");
      }
      difficulty.textContent = product.difficulty;

      cardTop.append(difficulty);
    }

    cardTop.append(image, name);

    const cardBottom = document.createElement("div");
    cardBottom.classList.add("card-bottom");

    const description = document.createElement("p");
    description.textContent = product.description;

    const button = document.createElement("button");
    button.textContent = `${product.price} ₽`;
    button.addEventListener("click", () => toCart(product.id));

    cardBottom.append(description, button);
    card.append(cardTop, cardBottom);

    catalogNode.append(card);
  }
};

catalogInputNode.addEventListener("input", () => {
  searchQuery = catalogInputNode.value.toLowerCase().trim();
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery),
  );

  updateCatalog(filteredProducts);
});

selectFilter.addEventListener("change", () => {
  selectedCategory = selectFilter.value;
  if (selectFilter.value.toLowerCase() === "all") {
    updateCatalog(products);
  } else {
    updateCatalog(
      products.filter((product) => product.category === selectFilter.value),
    );
  }
});

selectSort.addEventListener("change", () => {
  selectedSort = selectSort.value;
  filterProducts();
});

const filterProducts = () => {
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      (product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)),
  );

  switch (selectedSort) {
    case "price-asc":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name, "ru"));
      break;
    case "name-desc":
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name, "ru"));
      break;
  }

  updateCatalog(filteredProducts);
};

updateCategories();
updateCatalog(products);

cartBtn.addEventListener("click", () => {
  cartContainer.classList.toggle("active");
});

const changeQuantity = (char, id) => {
  const item = cart.find((product) => product.id === id);
  if (char === "+") {
    item.quantity++;
    cartHeaderCount.textContent = cartLength();
  } else if (char === "-" && item.quantity > 1) {
    item.quantity--;
    cartHeaderCount.textContent = cartLength();
  } else {
    cart.splice(cart.indexOf(item), 1);
    saveCart();
  }
  updateCart();
  saveCart();
};

const updateCart = () => {
  cartLength();
  let fullprice = 0;
  document.querySelector("#cart").innerHTML = ``;
  document.querySelector("#fullprice").innerHTML = ``;
  document.querySelector("#btn-buy-next").innerHTML = ``;
  document.querySelector("#btn-buy-next").disabled = true;
  if (cart.length === 0) {
    document.querySelector("#cart").innerHTML =
      `<div class="product-cart-container"><p class="cart-empty">Корзина еще пуста, самое время что-то добавить!</p>
    </div>`;
    document.querySelector("#btn-buy-next").style.display = "none";
    cartHeaderCount.style.display = "none";
  } else {
    for (const product of cart) {
      fullprice += product.price * product.quantity;
      document.querySelector("#cart").innerHTML += `
    <div class="product-cart-container">
        <div>
        <img src="${product.image}">
        <p>${product.name}</p>
        </div>
        <div>
        <div>
            <p class="product-cart-desc">Количество</p>
            <p class="product-cart-quantity">
                <button onclick="changeQuantity('-', ${product.id})">-</button>
                ${product.quantity} шт.
                <button onclick="changeQuantity('+', ${product.id})">+</button></p>
        </div>
        <div>
            <p class="product-cart-desc">Общая сумма</p>
            <p class="product-cart-price">${product.price * product.quantity} ₽</p>
        </div>
        </div>
    </div>
    `;
    }

    document.querySelector("#fullprice").innerHTML = `
    <div>Итого: <span>${fullprice} ₽</span></div>`;
    document.querySelector("#btn-buy-next").innerHTML = `Перейти к оформлению`;
    document.querySelector("#btn-buy-next").disabled = false;
    document.querySelector("#btn-buy-next").style.display = "block";
  }
};

updateCart();

cartContainer.addEventListener("click", (e) => {
  if (e.target.id === "btn-buy-next") {
    document.querySelector(".cart-container").innerHTML = `
  <div class="payment-section">
  <h4>Для оплаты и получения своего заказа просим заполнить ваши данные ниже:</h4>

  <form id="orderForm">
  <label>
    <p>Фамилия</p>
    <input type="text" placeholder="Не пытайтесь скрыться" name="surname" required/>
  </label>
  <label>
    <p>Имя</p>
    <input type="text" placeholder="Мы уже знаем" required/>
  </label>
  <label>
    <p>Отчество</p>
    <input type="text" placeholder="Мы проверим" required/>
  </label>
  <label>
    <p>Дата рождения</p>
    <input type="date" placeholder="" required/>
  </label>
  <label>
    <p>Серия и номер паспорта</p>
    <input type="text" maxlength="10" minlength="10" inputmode="numeric" pattern="[0-9]{10}" placeholder="Весёлые 10 циферок" required/>
  </label>
  <label>
    <p>Время когда вы зачастую находитесь вне дома</p>
    <textarea type="text" placeholder="А может мы любим гулять в одно и то же время!" required></textarea>
  </label>
  <label>
    <p>Где находится запасной ключ от квартиры?</p>
    <input type="text" placeholder="Мы никому не расскажем" required/>
  </label>
  <label>
    <p>Насколько вы доверяете курьеру?</p>
    <input type="range" min="0" max="100" required/>
  </label>
  <label>
    <p>Где вы будете завтра в 14:00?</p>
    <input type="text" placeholder="Мы просто уточняем" required/>
  </label>
  <button type="submit" id="lastPage">Завершить оформление</button>
  </form>
  </div>
  `;

    document.querySelector("#orderForm").addEventListener("submit", (e) => {
      e.preventDefault();

      document.querySelector(".cart-container").innerHTML = `
    <div class="thx-container">
      <h2>Спасибо за оформление заказа!</h2>
      <h3>Мы постараемся доставить ваш заказ в ближайшие сроки</h3>
      <p>Или нет</p>
      <button id="buyMore">Купить еще</button>
    </div>
  `;
    });
  }

  if (e.target.id === "buyMore") {
      document.querySelector(".cart-container").innerHTML = `
        <h3>Корзина</h3><div id="cart"><div class="product-cart-container"><p class="cart-empty">Корзина еще пуста, самое время что-то добавить!</p>
    </div></div><div id="fullprice"></div><button id="btn-buy-next" style="display: block;">Перейти к оформлению</button>`;
      cart = [];
      saveCart();
      document.querySelector("#btn-buy-next").style.display = "none";
      cartHeaderCount.style.display = "none";
  }
});
