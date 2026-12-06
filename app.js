const event = {
  venue: "Quán Nhậu Bà Tư",
  time: "20:00 - 20/12/2026",
  payer: "Minh",
};

const members = ["Minh", "Tuấn", "Hùng", "Lan", "Phúc"];

const items = [
  { name: "Bia Tiger (thùng)", qty: 2, price: 380000 },
  { name: "Lẩu thái", qty: 1, price: 450000 },
  { name: "Mực nướng", qty: 2, price: 120000 },
  { name: "Khoai tây chiên", qty: 1, price: 60000 },
];

function formatMoney(value) {
  return value.toLocaleString("vi-VN") + "đ";
}

function renderEvent() {
  document.getElementById("event-venue").textContent = event.venue;
  document.getElementById("event-time").textContent = event.time;
  document.getElementById("event-payer").textContent = event.payer;
}

function renderMembers() {
  document.getElementById("member-count").textContent = members.length;
  const list = document.getElementById("members");
  members.forEach(function (name) {
    const li = document.createElement("li");
    li.textContent = "🙂 " + name;
    list.appendChild(li);
  });
}

function renderItems() {
  const body = document.getElementById("items");
  items.forEach(function (item) {
    const tr = document.createElement("tr");
    [item.name, item.qty, formatMoney(item.price), formatMoney(item.qty * item.price)].forEach(
      function (text) {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      }
    );
    body.appendChild(tr);
  });
}

function splitBill() {
  const total = items.reduce(function (sum, item) {
    return sum + item.qty * item.price;
  }, 0);
  const perPerson = Math.ceil(total / members.length);

  const result = document.getElementById("result");
  result.innerHTML = "<h2>🧾 Kết quả</h2>";

  const totalEl = document.createElement("p");
  totalEl.className = "total";
  totalEl.textContent =
    "Tổng: " + formatMoney(total) + " • Chia đều " + members.length + " người: " + formatMoney(perPerson) + "/người";
  result.appendChild(totalEl);

  const ul = document.createElement("ul");
  members.forEach(function (name) {
    const li = document.createElement("li");
    const nameEl = document.createElement("span");
    nameEl.textContent = name === event.payer ? "💸 " + name + " (chủ chi)" : "🙂 " + name;
    const amountEl = document.createElement("strong");
    amountEl.textContent = formatMoney(perPerson);
    li.appendChild(nameEl);
    li.appendChild(amountEl);
    ul.appendChild(li);
  });
  result.appendChild(ul);
}

renderEvent();
renderMembers();
renderItems();
document.getElementById("split-btn").addEventListener("click", splitBill);
