const themeButton = document.querySelector("#theme");
const burger = document.querySelector("#burger");
const navigation = document.querySelector("#navigation");
const darkClass = document.documentElement.classList;

function showTheme() {
  themeButton.setAttribute("aria-pressed", String(darkClass.contains("dark")));
}
showTheme();
themeButton.addEventListener("click", () => {
  const dark = darkClass.toggle("dark");
  savedTheme = dark ? "dark" : "light";
  try { localStorage.setItem("safar.theme", savedTheme); } catch {}
  showTheme();
});
systemTheme.addEventListener("change", (event) => {
  if (!savedTheme) darkClass.toggle("dark", event.matches);
  showTheme();
});

function setMenu(open) {
  navigation.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
}
burger.addEventListener("click", () => setMenu(!navigation.classList.contains("is-open")));
window.matchMedia("(min-width: 768px)").addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("is-open") && !document.querySelector("dialog[open]")) {
    setMenu(false);
    burger.focus();
  }
});

const startField = document.querySelector("#start");
const endField = document.querySelector("#end");
function validateDates() {
  const nextDay = new Date(startField.valueAsNumber + 86400000);
  endField.min = Number.isNaN(nextDay.getTime()) ? startField.min : nextDay.toISOString().slice(0, 10);
  endField.setCustomValidity(endField.value && endField.value <= startField.value
    ? "Қайтару күнін алу күнінен кейін таңдаңыз." : "");
}
startField.addEventListener("input", validateDates);
endField.addEventListener("input", validateDates);
validateDates();

const tripForm = document.querySelector("#fleet-search");
if (tripForm) {
  tripForm.querySelectorAll('[name="category"]').forEach((radio) => {
    radio.addEventListener("change", () => tripForm.requestSubmit());
  });
}

const carDialog = document.querySelector("#car-dialog");
const ordersDialog = document.querySelector("#orders-dialog");
const reserveButton = document.querySelector("#reserve");
const cards = [...document.querySelectorAll("[data-car]")];
const storageKey = "safar.bookings.v1";
const months = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым",
  "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];
let selectedTrip;
let orders = readOrders();

function readOrders() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeOrders(updated) {
  try { localStorage.setItem(storageKey, JSON.stringify(updated)); } catch {}
  orders = updated;
  updateBadges();
}

function price(amount) {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
}

function overlaps(trip) {
  return orders.some((order) => order.car === trip.car && order.start < trip.end && trip.start < order.end);
}

function updateBadges() {
  cards.forEach((card) => {
    const period = tripForm ? card.dataset : {car: card.dataset.car, start: startField.value, end: endField.value};
    card.querySelector("[data-status]").textContent = overlaps(period) ? "Брондалған" : "Бос";
  });
}

function dateLabel(value) {
  const [year, month, day] = value.split("-").map(Number);
  return day + " " + months[month - 1] + " " + year;
}

function openDetails(card) {
  const data = card.dataset;
  const onHomePage = !tripForm;
  if (onHomePage && !startField.form.reportValidity()) return;

  const start = onHomePage ? startField.value : data.start;
  const end = onHomePage ? endField.value : data.end;
  const days = (Date.parse(end) - Date.parse(start)) / 86400000;
  selectedTrip = {car: data.car, name: data.name, city: data.city, start, end, total: days * Number(data.price)};
  document.querySelector("#car-title").textContent = data.name;
  document.querySelector("#car-spec").textContent = data.city + " · " + data.spec;
  document.querySelector("#car-start").textContent = dateLabel(start);
  document.querySelector("#car-end").textContent = dateLabel(end);
  document.querySelector("#car-rate").textContent = price(data.price);
  document.querySelector("#total-label").textContent = days + " тәуліктің құны";
  document.querySelector("#car-total").textContent = price(selectedTrip.total);
  const booked = overlaps(selectedTrip);
  reserveButton.disabled = booked;
  document.querySelector("#booking-note").textContent = booked ? "Осы көлік таңдалған мерзімге брондалған." : "";
  carDialog.showModal();
}

function addText(parent, tag, content, className) {
  const element = document.createElement(tag);
  element.textContent = content;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function renderOrders() {
  const container = document.querySelector("#orders");
  container.replaceChildren();
  if (orders.length === 0) {
    addText(container, "p", "Сізде әзірге брон жоқ.", "text-muted");
  }
  orders.forEach((order, index) => {
    const block = document.createElement("section");
    block.className = "order-item";
    addText(block, "h3", order.name);
    addText(block, "p", order.city + " · " + price(order.total), "order-info");
    addText(block, "p", dateLabel(order.start) + " – " + dateLabel(order.end), "order-info");
    const cancel = addText(block, "button", "Броннан бас тарту", "order-cancel");
    cancel.type = "button";
    cancel.setAttribute("aria-label", order.name + " — броннан бас тарту");
    cancel.addEventListener("click", () => {
      writeOrders(orders.filter((_, position) => position !== index));
      renderOrders();
      document.querySelector("#order-status").textContent = "Брон жойылды.";
      ordersDialog.querySelector("[data-close]").focus();
    });
    container.append(block);
  });
}

for (const input of [startField, endField]) {
  const label = input.parentElement.querySelector(".date-label");
  const refresh = () => {
    label.textContent = input.value ? dateLabel(input.value) : "Күнді таңдаңыз";
    updateBadges();
  };
  refresh();
  input.parentElement.classList.add("has-date-label");
  input.addEventListener("input", refresh);
}

cards.forEach((card) => card.querySelector("[data-details]").addEventListener("click", () => openDetails(card)));
updateBadges();

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("[data-orders]").addEventListener("click", () => {
  document.querySelector("#order-status").textContent = "";
  renderOrders();
  ordersDialog.showModal();
});
reserveButton.addEventListener("click", () => {
  if (!selectedTrip || overlaps(selectedTrip)) return;
  writeOrders([...orders, selectedTrip]);
  carDialog.close();
  renderOrders();
  document.querySelector("#order-status").textContent = "Брон сақталды.";
  ordersDialog.showModal();
});
window.addEventListener("storage", (event) => {
  if (event.key !== storageKey && event.key !== null) return;
  orders = readOrders();
  updateBadges();
  if (ordersDialog.open) renderOrders();
  if (carDialog.open) reserveButton.disabled = overlaps(selectedTrip);
});
