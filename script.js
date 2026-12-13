// Replace with your uncle's actual 10-digit WhatsApp number (keep 91 country code)
const SHOP_WHATSAPP_NUMBER = "919948512752";

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// WhatsApp Print Order Form Handler
const printOrderForm = document.getElementById("print-order-form");

printOrderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("cust-name").value.trim();
  const paperSize = document.getElementById("paper-size").value;
  const color = document.getElementById("print-color").value;
  const sides = document.getElementById("print-sides").value;
  const copies = document.getElementById("print-copies").value;

  const selectedFinishing = Array.from(
    document.querySelectorAll(".finishing-opt:checked")
  ).map((cb) => cb.value);

  const finishingText =
    selectedFinishing.length > 0 ? selectedFinishing.join(", ") : "None";

  const message =
    `Hello Ravi Kishore Net Center,%0A` +
    `I would like to place a print order:%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Paper Size:* ${encodeURIComponent(paperSize)}%0A` +
    `*Print Type:* ${encodeURIComponent(color)}%0A` +
    `*Sides:* ${encodeURIComponent(sides)}%0A` +
    `*Copies:* ${encodeURIComponent(copies)}%0A` +
    `*Finishing:* ${encodeURIComponent(finishingText)}%0A%0A` +
    `_(Attaching my document now)_`;

  const whatsappURL = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${message}`;
  window.open(whatsappURL, "_blank");
});