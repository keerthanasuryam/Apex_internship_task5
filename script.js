let products = [
    {name: "Phone", price: 300},
    {name: "Laptop", price: 800},
    {name: "Headphones", price: 200}
];

let ascending = true;

// DISPLAY PRODUCTS
function displayProducts(list) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p => {
        let div = document.createElement("div");
        div.textContent = `${p.name} - ₹${p.price}`;
        container.appendChild(div);
    });
}

// FILTER
function filterProducts() {
    let value = document.getElementById("filter").value;

    if (value === "low") {
        displayProducts(products.filter(p => p.price < 500));
    } else if (value === "high") {
        displayProducts(products.filter(p => p.price >= 500));
    } else {
        displayProducts(products);
    }
}

// SORT
function sortProducts() {
    products.sort((a, b) => ascending ? a.price - b.price : b.price - a.price);
    ascending = !ascending;
    displayProducts(products);
}

// TO-DO LOCAL STORAGE
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (!task) return;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    loadTasks();
}

function loadTasks() {
    let list = document.getElementById("tasks");
    list.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((t, i) => {
        let li = document.createElement("li");
        li.textContent = t;

        let btn = document.createElement("button");
        btn.textContent = "X";
        btn.onclick = () => {
            tasks.splice(i, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            loadTasks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

// INIT
displayProducts(products);
loadTasks();