// const title = document.getElementById("title");
// console.log(title.parentElement);
// title.parentElement.style.backgroundColor = "lightyellow";

const card = document.getElementById("card");
console.log(card.children);
console.log(card.children.length);

console.log(card.children[0]);
console.log(card.children[1]);
console.log(card.children[2]);

const menu = document.getElementById("menu");
console.log(menu.firstElementChild);
console.log(menu.lastElementChild);
menu.firstElementChild.style.color = "blue";
menu.lastElementChild.style.fontWeight = "bold";

const first = document.querySelector("#first");
const second = document.getElementById("second");
console.log(first.nextElementSibling);
// console.log(second.nextElementSibling);
console.log(first.nextElementSibling.textContent);
console.log(second.previousElementSibling.textContent);

const button = document.querySelector(".buy-btn");
const product = button.closest(".product-card");
console.log(product);
