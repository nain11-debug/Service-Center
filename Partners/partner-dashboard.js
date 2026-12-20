const partnerName = document.body.dataset.partnerName;
const partnerSlug = document.body.dataset.partnerSlug;
const peso = new Intl.NumberFormat("en-PH", { style:"currency", currency:"PHP", maximumFractionDigits:0 });
let bookings = [];

try {
  const stored = JSON.parse(localStorage.getItem("suluBookings") || "[]");
  bookings = (Array.isArray(stored) ? stored : []).filter((booking) => booking.serviceName === partnerName);
} catch (_) { bookings = []; }

document.getElementById("partner-title").textContent = partnerName;
document.querySelectorAll("[data-partner-name]:not(body)").forEach((element) => element.textContent = partnerName);

function startOfWeek(date) {
  const value = new Date(date);
  value.setHours(0,0,0,0);
  const day = value.getDay();
  value.setDate(value.getDate() - (day === 0 ? 6 : day - 1));
  return value;
}

function inPeriod(booking, period) {
  if (period === "all") return true;
  const date = new Date(booking.createdAt);
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  if (period === "week") return date >= startOfWeek(now);
  if (period === "month") return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  return true;
}

function amountFor(booking) {
  const amount = Number(booking.amount);
  return Number.isFinite(amount) ? amount : 0;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString("en-PH", { dateStyle:"medium", timeStyle:"short" });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
  }[character]));
}

function filteredBookings() {
  const period = document.getElementById("period-filter").value;
  const query = document.getElementById("booking-search").value.trim().toLowerCase();
  return bookings.filter((booking) =>
    inPeriod(booking, period) &&
    (!query || [booking.id, booking.username, booking.user, booking.serviceName, booking.category, booking.status].some((value) =>
      String(value || "").toLowerCase().includes(query)))
  );
}

function render() {
  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekTotal = bookings.reduce((sum, booking) => {
    const date = new Date(booking.createdAt);
    return date >= weekStart ? sum + amountFor(booking) : sum;
  }, 0);
  const monthTotal = bookings.reduce((sum, booking) => {
    const date = new Date(booking.createdAt);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
      ? sum + amountFor(booking) : sum;
  }, 0);
  document.getElementById("all-count").textContent = bookings.length;
  document.getElementById("weekly-income").textContent = peso.format(weekTotal);
  document.getElementById("monthly-income").textContent = peso.format(monthTotal);
  document.getElementById("total-income").textContent = peso.format(bookings.reduce((sum, booking) => sum + amountFor(booking), 0));

  const visible = filteredBookings();
  const rows = document.getElementById("booking-rows");
  rows.replaceChildren();
  visible.forEach((booking) => {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + escapeHtml(booking.id || "—") + "</td>" +
      "<td>" + escapeHtml(booking.serviceName || "—") + "</td>" +
      "<td>" + escapeHtml(booking.category || "—") + "</td>" +
      "<td>" + escapeHtml(formatDate(booking.createdAt)) + "</td>" +
      "<td>" + escapeHtml(booking.username || booking.user || "—") + "</td>" +
      "<td>" + escapeHtml(booking.partySize || "—") + "</td>" +
      "<td><span class=\"status\">" + escapeHtml(booking.status || "confirmed") + "</span></td>" +
      "<td>" + escapeHtml(peso.format(amountFor(booking))) + "</td>";
    rows.append(row);
  });
  document.getElementById("empty-state").hidden = visible.length > 0;
}

function printableDocument() {
  const rows = filteredBookings().map((booking) =>
    "<tr><td>" + escapeHtml(booking.id || "—") + "</td><td>" + escapeHtml(booking.serviceName || "—") + "</td><td>" +
    escapeHtml(booking.category || "—") + "</td><td>" + escapeHtml(formatDate(booking.createdAt)) + "</td><td>" +
    escapeHtml(booking.username || booking.user || "—") + "</td><td>" + escapeHtml(booking.partySize || "—") + "</td><td>" +
    escapeHtml(booking.status || "confirmed") + "</td><td>" +
    escapeHtml(peso.format(amountFor(booking))) + "</td></tr>").join("");
  return "<html><head><meta charset=\"utf-8\"><title>" + escapeHtml(partnerName) + " Booking List</title></head>" +
    "<body><h1>Sulu Booking Hub — " + escapeHtml(partnerName) + " Booking List</h1>" +
    "<table border=\"1\" cellspacing=\"0\" cellpadding=\"6\" style=\"border-collapse:collapse;width:100%;font-family:Arial;font-size:11px\">" +
    "<thead><tr><th>Reference</th><th>Service</th><th>Category</th><th>Date</th><th>Username</th><th>Party</th><th>Status</th><th>Amount</th></tr></thead>" +
    "<tbody>" + rows + "</tbody></table>" + (rows ? "" : "<p>No bookings are available.</p>") + "</body></html>";
}

document.getElementById("print-list").addEventListener("click", () => window.print());
document.getElementById("download-doc").addEventListener("click", () => {
  const blob = new Blob(["\ufeff" + printableDocument()], { type:"application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = partnerSlug + "-booking-list.doc";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
document.getElementById("booking-search").addEventListener("input", render);
document.getElementById("period-filter").addEventListener("change", render);
document.querySelectorAll("[data-partner-logout], #partner-logout").forEach((logoutControl) => {
  logoutControl.addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.removeItem("suluPartnerSession");
    window.location.href = "./index.html";
  });
});
render();
