/*==================================================
    PREMIUM MENU MODULE
==================================================*/

// ==========================
// MENU DATA
// ==========================

const menuItems = [
  {
    id: 1,
    name: "Butter Chicken",
    category: "Indian",
    price: 320,
    rating: 4.9,
    type: "Non-Veg",
    popular: true,
    special: true,
    image: "images/menu/butter chicken.png",
    description: "Rich creamy tomato gravy with tender chicken."
  },
  {
    id: 2,
    name: "Chicken Biryani",
    category: "Indian",
    price: 280,
    rating: 4.8,
    type: "Non-Veg",
    popular: true,
    special: false,
    image: "images/menu/chicken biryani.png",
    description: "Long grain basmati rice with aromatic spices."
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "Tandoori",
    price: 240,
    rating: 4.9,
    type: "Veg",
    popular: false,
    special: true,
    image: "images/menu/paneer-tikka.png",
    description: "Char grilled cottage cheese with spices."
  },
  {
    id: 4,
    name: "Hakka Noodles",
    category: "Chinese",
    price: 220,
    rating: 4.7,
    type: "Veg",
    popular: false,
    special: false,
    image: "images/menu/hakka-noodles.png",
    description: "Classic wok tossed noodles."
  },
  {
    id: 5,
    name: "Veg Fried Rice",
    category: "Chinese",
    price: 190,
    rating: 4.8,
    type: "Veg",
    popular: false,
    special: false,
    image: "images/menu/fried rice.png",
    description: "Fresh vegetables with aromatic rice."
  },
  {
    id: 6,
    name: "Tandoori Chicken",
    category: "Tandoori",
    price: 380,
    rating: 5.0,
    type: "Non-Veg",
    popular: true,
    special: true,
    image: "images/menu/tandori chicken.png",
    description: "Traditional clay oven roasted chicken."
  },
  {
    id: 7,
    name: "Gulab Jamun",
    category: "Dessert",
    price: 120,
    rating: 4.9,
    type: "Veg",
    popular: true,
    special: false,
    image: "images/menu/gulab jamun.png",
    description: "Soft milk dumplings in sugar syrup."
  },
  {
    id: 8,
    name: "Chocolate Brownie",
    category: "Dessert",
    price: 180,
    rating: 4.8,
    type: "Veg",
    popular: false,
    special: true,
    image: "images/menu/chocolate brownie.jpeg",
    description: "Warm chocolate brownie served fresh."
  }
];
/*=========================================
        FAVORITES
=========================================*/

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// ==========================
// DOM
// ==========================

const menuGrid = document.querySelector(".menu-grid");

if (menuGrid) {
  renderMenu(menuItems);
}

// ==========================
// RENDER MENU
// ==========================

function renderMenu(items) {

  menuGrid.innerHTML = "";

  items.forEach(item => {

    menuGrid.innerHTML += `

    

        <div class="food-image">

          <button
    class="favorite-btn ${favorites.includes(item.id) ? "active" : ""}"
    data-id="${item.id}"
>
    <i class="fa-solid fa-heart"></i>
</button>

          <span class="food-type ${item.type === "Veg" ? "veg" : "nonveg"}">
            ${item.type}
          </span>

          <img
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
          >
          </div>

        

        <div class="food-content">

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <div class="food-info">

                <span class="price">

                    ₹${item.price}

                </span>

                <span class="rating">

                    ⭐ ${item.rating}

                </span>

            </div>

            <a href="#reservation" class="order-btn">

                Reserve Table

            </a>

        </div>

      </article>

    `;

  });

}
/*=========================================
        MENU FILTER
=========================================*/

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active Button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.textContent.trim();

        if (category === "All") {

            renderMenu(menuItems);

            return;
        }

        const filteredItems = menuItems.filter(item => item.category === category);

        renderMenu(filteredItems);

    });

});
/*=========================================
        FAVORITE EVENTS
=========================================*/

document.addEventListener("click", function (e) {

    const btn = e.target.closest(".favorite-btn");

    if (!btn) return;

    const id = Number(btn.dataset.id);

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    renderMenu(getCurrentMenu());

});

/*=========================================
        CURRENT MENU
=========================================*/

function getCurrentMenu(){

    const activeBtn = document.querySelector(".filter-btn.active");

    if(!activeBtn) return menuItems;

    const category = activeBtn.textContent.trim();

    if(category==="All") return menuItems;

    return menuItems.filter(item=>item.category===category);

}
/*=========================================
SEARCH
=========================================*/

const searchInput = document.getElementById("menuSearch");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

const filtered=menuItems.filter(item=>

item.name.toLowerCase().includes(value) ||

item.category.toLowerCase().includes(value)

);

renderMenu(filtered);

});

}