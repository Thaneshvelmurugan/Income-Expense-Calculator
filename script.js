let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editId = null;

const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const list = document.getElementById("list");

document.getElementById("addBtn").onclick = addEntry;
document.getElementById("resetBtn").onclick = resetForm;

document.querySelectorAll("input[name='filter']").forEach(r =>
  r.onchange = render
);

function save() {
  localStorage.setItem("entries", JSON.stringify(entries));
}

function addEntry() {
  if (!desc.value || !amount.value) return alert("Fill all fields");

  if (editId) {
    const item = entries.find(e => e.id === editId);
    item.desc = desc.value;
    item.amount = +amount.value;
    item.type = type.value;
    editId = null;
  } else {
    entries.push({
      id: Date.now(),
      desc: desc.value,
      amount: +amount.value,
      type: type.value
    });
  }

  save();
  resetForm();
  render();
}

function resetForm() {
  desc.value = "";
  amount.value = "";
  type.value = "income";
  editId = null;
}

function deleteEntry(id) {
  entries = entries.filter(e => e.id !== id);
  save();
  render();
}

function editEntry(id) {
  const item = entries.find(e => e.id === id);
  desc.value = item.desc;
  amount.value = item.amount;
  type.value = item.type;
  editId = id;
}

function getFiltered() {
  const f = document.querySelector("input[name='filter']:checked").value;
  if (f === "all") return entries;
  return entries.filter(e => e.type === f);
}

function render() {
  list.innerHTML = "";

  const filtered = getFiltered();

  let income = 0, expense = 0;

  entries.forEach(e => {
    if (e.type === "income") income += e.amount;
    else expense += e.amount;
  });

  document.getElementById("totalIncome").innerText = income;
  document.getElementById("totalExpense").innerText = expense;
  document.getElementById("balance").innerText = income - expense;

  filtered.forEach(e => {
    const li = document.createElement("li");
    li.className = `item ${e.type}`;

    li.innerHTML = `
      ${e.desc} - ₹${e.amount}
      <span class="actions">
        <button onclick="editEntry(${e.id})">Edit</button>
        <button onclick="deleteEntry(${e.id})">Delete</button>
      </span>
    `;

    list.appendChild(li);
  });
}

render();
