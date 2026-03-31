const menuItems = document.querySelectorAll(".menu-item");
const burger = document.querySelector(".burger-btn");
const menu = document.querySelector(".menu");

menuItems.forEach((item) => {
  const btn = item.querySelector(".menu-btn");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    item.classList.toggle("active");
    menuItems.forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });
  });
});

// Hamburger
burger.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// klik xaricdə olarsa dropdown-ları bağla
document.addEventListener("click", (e) => {
  menuItems.forEach((item) => {
    if (!item.contains(e.target) && !burger.contains(e.target)) {
      item.classList.remove("active");
    }
  });
});
