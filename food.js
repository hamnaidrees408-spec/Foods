
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });
});

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const food = document.getElementById("foodItem").value;
    const quantity = document.getElementById("quantity").value;

    const message = document.getElementById("orderMessage");

    message.textContent =
        "Thank you " + name +
        "! Your " + quantity + " " + food +
        " order details have been entered.";

    orderForm.reset();

});
