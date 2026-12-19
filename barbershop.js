const fieldIds = ["name", "variety", "quantity", "visit", "telephone_number"];
const STORAGE_KEY = "barbershop_orders";
const tableBody = document.querySelector(".table1 tbody");

// Добавляет одну строку в таблицу.
// textContent вместо innerHTML: введённый текст всегда остаётся просто текстом.
function addRow(values) {
    const row = tableBody.insertRow();
    for (const value of values) {
        row.insertCell().textContent = value;
    }
}

// Достаёт сохранённые заказы из localStorage (если там пусто или ошибка, вернёт пустой список)
function loadOrders() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function clearForm() {
    for (const id of fieldIds) {
        document.getElementById(id).value = "";
    }
    document.getElementById("variety").selectedIndex = 0;
    document.getElementById("telephone_number").value = "+7";
}

function newOrder() {
    const values = fieldIds.map(id => document.getElementById(id).value.trim());
    const [name, service, quantity, visit, phone] = values;

    if (!name || service === "Выберите услугу" || !quantity || !visit) {
        alert("Заполните все поля");
        return;
    }
    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
        alert("Количество человек должно быть целым числом, не меньше 1");
        return;
    }
    if (phone.length !== 12) {
        alert("Введите номер телефона полностью");
        return;
    }

    addRow(values);

    const orders = loadOrders();
    orders.push(values);
    saveOrders(orders);

    clearForm();
}

function clearOrders() {
    if (!confirm("Удалить все записи из таблицы?")) {
        return;
    }
    localStorage.removeItem(STORAGE_KEY);
    tableBody.innerHTML = "";
}

// При загрузке страницы показываем ранее сохранённые заказы
loadOrders().forEach(addRow);
