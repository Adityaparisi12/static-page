// Replace with your uncle's actual 10-digit WhatsApp number (keep 91 country code)
const SHOP_WHATSAPP_NUMBER = "919948512752";

// Complete list of Ravi Kishore Net Center services & products
const SERVICES_DATA = [
  {
    id: 1,
    name: "A4 & Legal Xerox (B&W / Color)",
    category: "printing",
    categoryLabel: "Print Services",
    details: "Single & double side high-speed A4, Legal, and Bond paper printing"
  },
  {
    id: 2,
    name: "WhatsApp & Email Printing",
    category: "printing",
    categoryLabel: "Print Services",
    details: "Send PDFs, resumes, or tickets on WhatsApp for instant printout"
  },
  {
    id: 3,
    name: "Lamination & PVC Card Printing",
    category: "pvc-lamination",
    categoryLabel: "PVC & Lamination",
    details: "Certificate thermal lamination & durable smart/ID card printing"
  },
  {
    id: 4,
    name: "Spiral Binding & Photo Printing",
    category: "pvc-lamination",
    categoryLabel: "Binding & Photos",
    details: "Project spiral binding with cover & glossy passport/studio photos"
  },
  {
    id: 5,
    name: "New PAN Card Entry",
    category: "pan-passport",
    categoryLabel: "Govt. Services",
    details: "New PAN application entry, document scan & e-PAN card print"
  },
  {
    id: 6,
    name: "Passport Application",
    category: "pan-passport",
    categoryLabel: "Govt. Services",
    details: "Fresh & renewal Passport Seva online application & slot booking"
  },
  {
    id: 7,
    name: "Constable, SI & Indian Navy, Other Online Applications",
    category: "job-portals",
    categoryLabel: "Govt. Job Portals",
    details: "Online form filling, photo/sign resizing & admit card printouts"
  },
  {
    id: 8,
    name: "Paper Bundles, Bond & Photo Papers",
    category: "stationery",
    categoryLabel: "Stationary Store",
    details: "A4/Legal paper bundles, bond sheets, glossy photo paper sheets"
  },
  {
    id: 9,
    name: "Files, Books & Pens",
    category: "stationery",
    categoryLabel: "Stationary Store",
    details: "Office files, notebooks, record books, ball & gel pens"
  },
  {
    id: 10,
    name: "Printer Cartridges, Ink Bottles & Refilling",
    category: "cartridges",
    categoryLabel: "Printer Supplies",
    details: "Black/Color ink bottles, new cartridges & instant refilling"
  },
  {
    id: 11,
    name: "TV & Mobile Balance Recharge",
    category: "recharges",
    categoryLabel: "Payment & Recharge",
    details: "All prepaid mobile networks & DTH / Cable TV balance top-ups"
  }
];

const tableBody = document.getElementById("services-table-body");
const cardsBody = document.getElementById("services-cards-body");
const searchInput = document.getElementById("table-search");
const navItems = document.querySelectorAll(".nav-item");
const mobileChips = document.querySelectorAll(".mobile-chip");
const mobileResetBtn = document.getElementById("mobile-reset-btn");
const pageTitle = document.getElementById("current-page-title");
const serviceSelect = document.getElementById("service-select");
const sidebar = document.getElementById("sidebar");
const dashboardTopCard = document.getElementById("dashboard-top-card");
const aboutSection = document.getElementById("about-section");

const ALL_THEMES = [
  "theme-printing",
  "theme-pvc-lamination",
  "theme-pan-passport",
  "theme-job-portals",
  "theme-stationery",
  "theme-cartridges",
  "theme-recharges"
];

// Switch left sidebar background theme based on active tab
function setSidebarTheme(tab) {
  sidebar.classList.remove(...ALL_THEMES);
  if (tab && tab !== "dashboard") {
    sidebar.classList.add(`theme-${tab}`);
  }
}

// Control visibility of Order Form and About section per tab
function updateVisibleSections(tab) {
  const isDashboard = tab === "dashboard";

  if (dashboardTopCard) {
    dashboardTopCard.classList.toggle("hidden", !isDashboard);
  }
  if (aboutSection) {
    aboutSection.classList.toggle("hidden", !isDashboard);
  }
  if (mobileResetBtn) {
    mobileResetBtn.classList.toggle("hidden", isDashboard);
  }
}

// Keep desktop sidebar and mobile swipeable category chips in sync
function syncActiveTabs(tab) {
  navItems.forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });

  mobileChips.forEach((chip) => {
    const isActive = chip.dataset.tab === tab;
    chip.classList.toggle("bg-slate-900", isActive);
    chip.classList.toggle("text-white", isActive);
    chip.classList.toggle("border-slate-900", isActive);
    chip.classList.toggle("font-bold", isActive);

    chip.classList.toggle("bg-slate-100", !isActive);
    chip.classList.toggle("text-slate-700", !isActive);
    chip.classList.toggle("border-slate-300", !isActive);
    chip.classList.toggle("font-semibold", !isActive);
  });
}

// Render BOTH Desktop Table and Mobile Service Cards
function renderServices(items) {
  tableBody.innerHTML = "";
  if (cardsBody) cardsBody.innerHTML = "";

  if (items.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="py-6 text-center text-slate-500">No matching service or item found.</td>
      </tr>
    `;
    if (cardsBody) {
      cardsBody.innerHTML = `<div class="p-6 text-center text-sm text-slate-500">No matching service or item found.</div>`;
    }
    return;
  }

  items.forEach((item, index) => {
    const canOrderOnline =
      item.category === "printing" ||
      item.category === "pvc-lamination" ||
      item.category === "recharges";
    const waLink = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello Ravi Kishore Net Center, I need: " + item.name
    )}`;

    // 1. Desktop Table Row
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50 transition";

    const desktopActions = canOrderOnline
      ? `
        <td class="py-3 px-4 text-center">
          <button onclick="selectServiceInForm('${item.name}')" title="Fill in Form" class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-500 hover:bg-sky-600 text-white shadow-sm transition">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
        </td>
        <td class="py-3 px-4 text-center">
          <a href="${waLink}" target="_blank" title="Order on WhatsApp" class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
            <i class="fa-brands fa-whatsapp"></i>
          </a>
        </td>
      `
      : `
        <td colspan="2" class="py-3 px-4 text-center">
          <span class="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold px-3 py-1 rounded-full">
            <i class="fa-solid fa-store"></i> Visit Shop in Person
          </span>
        </td>
      `;

    tr.innerHTML = `
      <td class="py-3 px-4 font-semibold text-slate-600">${index + 1}</td>
      <td class="py-3 px-4 font-bold text-slate-900">${item.name}</td>
      <td class="py-3 px-4">
        <span class="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          ${item.categoryLabel}
        </span>
      </td>
      <td class="py-3 px-4 text-slate-600 text-xs">${item.details}</td>
      ${desktopActions}
    `;
    tableBody.appendChild(tr);

    // 2. Mobile Service Card
    if (cardsBody) {
      const card = document.createElement("div");
      card.className = "p-4 bg-white space-y-2.5";

      const mobileFooter = canOrderOnline
        ? `
          <div class="pt-1 flex items-center gap-2">
            <a href="${waLink}" target="_blank" class="flex-1 bg-emerald-600 active:bg-emerald-700 text-white text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5">
              <i class="fa-brands fa-whatsapp text-sm"></i> WhatsApp Order
            </a>
            <button type="button" onclick="selectServiceInForm('${item.name}')" class="bg-slate-100 active:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5">
              <i class="fa-solid fa-pen-to-square"></i> Fill Form
            </button>
          </div>
        `
        : `
          <div class="pt-1 flex items-center justify-between gap-2 text-xs">
            <span class="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 font-semibold px-2.5 py-1.5 rounded-lg">
              <i class="fa-solid fa-store"></i> Visit Shop in Person
            </span>
            <a href="tel:+919948512752" class="text-slate-700 font-bold underline px-2 py-1">
              Call to Enquire
            </a>
          </div>
        `;

      card.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-bold text-slate-900 text-sm leading-snug">${index + 1}. ${item.name}</h3>
          <span class="shrink-0 bg-slate-100 text-slate-700 border border-slate-300 text-[11px] font-semibold px-2 py-0.5 rounded">
            ${item.categoryLabel}
          </span>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed">${item.details}</p>
        ${mobileFooter}
      `;
      cardsBody.appendChild(card);
    }
  });
}

function selectTab(tab, labelText) {
  syncActiveTabs(tab);
  if (labelText) {
    pageTitle.textContent = labelText;
  }
  setSidebarTheme(tab);
  updateVisibleSections(tab);

  if (tab === "dashboard") {
    renderServices(SERVICES_DATA);
  } else {
    const filtered = SERVICES_DATA.filter((s) => s.category === tab);
    renderServices(filtered);
  }
}

// Auto-fill form when user clicks Fill Form
window.selectServiceInForm = function (serviceName) {
  selectTab("dashboard", "Service Dashboard");
  const lower = serviceName.toLowerCase();
  if (lower.includes("whatsapp")) {
    serviceSelect.value = "WhatsApp / Email Document Print";
  } else if (lower.includes("xerox")) {
    serviceSelect.value = "A4 / Legal Xerox (B&W or Color)";
  } else {
    serviceSelect.value = "Other Service / Stationery";
  }
  document.getElementById("cust-name").focus();
  document.getElementById("order-workspace").scrollIntoView({ behavior: "smooth" });
};

// Desktop Sidebar Click
navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    const label = btn.innerText.replace("HOT", "").trim();
    selectTab(tab, label);
    sidebar.classList.add("-translate-x-full");
  });
});

// Mobile Category Chips Click
mobileChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const tab = chip.dataset.tab;
    const label = tab === "dashboard" ? "Service Dashboard" : chip.innerText.trim();
    selectTab(tab, label);
  });
});

// Banner 3-tile click filter
document.querySelectorAll(".service-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const cat = tile.dataset.category;
    selectTab(cat);
  });
});

// Show All buttons (Desktop & Mobile)
function resetAllFilters() {
  searchInput.value = "";
  selectTab("dashboard", "Service Dashboard");
}

document.getElementById("reset-filter-btn").addEventListener("click", resetAllFilters);
if (mobileResetBtn) {
  mobileResetBtn.addEventListener("click", resetAllFilters);
}

// Live search (updates both mobile cards & desktop table)
searchInput.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = SERVICES_DATA.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.details.toLowerCase().includes(q) ||
      s.categoryLabel.toLowerCase().includes(q)
  );
  renderServices(filtered);
});

// Mobile sidebar toggle
document.getElementById("open-sidebar").addEventListener("click", () => {
  sidebar.classList.remove("-translate-x-full");
});
document.getElementById("close-sidebar").addEventListener("click", () => {
  sidebar.classList.add("-translate-x-full");
});

// Form Submit -> Opens WhatsApp with pre-filled details
document.getElementById("portal-request-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const mode = document.querySelector('input[name="orderMode"]:checked').value;
  const service = serviceSelect.value;
  const name = document.getElementById("cust-name").value.trim();
  const qty = document.getElementById("cust-qty").value.trim();
  const notes = document.getElementById("cust-notes").value.trim() || "None";

  const msg =
    `Hello Ravi Kishore Net Center,%0A` +
    `*Order Mode:* ${encodeURIComponent(mode)}%0A` +
    `*Service/Item:* ${encodeURIComponent(service)}%0A` +
    `*Customer Name:* ${encodeURIComponent(name)}%0A` +
    `*Quantity/Copies:* ${encodeURIComponent(qty)}%0A` +
    `*Details:* ${encodeURIComponent(notes)}`;

  window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${msg}`, "_blank");
});

// Initial render
renderServices(SERVICES_DATA);

// Automatic Open / Closed Status based on current time
function updateShopStatus() {
  const statusEl = document.getElementById("shop-status");
  if (!statusEl) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let isOpen = false;

  if (day === 0) {
    // Sunday: 9:00 AM (540) to 2:00 PM (840)
    isOpen = currentMinutes >= 9 * 60 && currentMinutes < 14 * 60;
  } else {
    // Monday - Saturday: 8:30 AM (510) to 9:30 PM (1290)
    isOpen = currentMinutes >= 8 * 60 + 30 && currentMinutes < 21 * 60 + 30;
  }

  if (isOpen) {
    statusEl.textContent = "Center Open";
    statusEl.className = "text-[10px] text-emerald-700 font-semibold";
  } else {
    statusEl.textContent = "Center Closed";
    statusEl.className = "text-[10px] text-red-600 font-semibold";
  }
}

updateShopStatus();
setInterval(updateShopStatus, 60000);