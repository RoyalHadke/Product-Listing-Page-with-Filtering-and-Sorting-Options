// ==========================
// TO-DO LIST WITH LOCAL STORAGE
// ==========================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(taskText);

    saveTasks();

    displayTasks();

    input.value = "";
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML =
            task +
            ' <button onclick="deleteTask(' +
            index +
            ')">Delete</button>';

        taskList.appendChild(li);
    });
}

// ==========================
// PRODUCT LISTING
// ==========================

const products = [

    {
        name: "Laptop",
        category: "Electronics",
        price: 55000,
        rating: 4.8
    },

    {
        name: "Smartphone",
        category: "Electronics",
        price: 25000,
        rating: 4.5
    },

    {
        name: "Headphones",
        category: "Accessories",
        price: 3000,
        rating: 4.2
    },

    {
        name: "Watch",
        category: "Accessories",
        price: 5000,
        rating: 4.6
    },

    {
        name: "Shoes",
        category: "Fashion",
        price: 2000,
        rating: 4.1
    },

    {
        name: "Jacket",
        category: "Fashion",
        price: 3500,
        rating: 4.7
    }

];

function displayProducts() {

    const category =
        document.getElementById("categoryFilter").value;

    const sort =
        document.getElementById("sortOption").value;

    let filteredProducts = [...products];

    // FILTER

    if (category !== "all") {

        filteredProducts =
            filteredProducts.filter(function(product) {
                return product.category === category;
            });
    }

    // SORT

    if (sort === "priceLow") {

        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });

    } else if (sort === "priceHigh") {

        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });

    } else if (sort === "rating") {

        filteredProducts.sort(function(a, b) {
            return b.rating - a.rating;
        });
    }

    const container =
        document.getElementById("productContainer");

    container.innerHTML = "";

    filteredProducts.forEach(function(product) {

        const card =
            document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML =
            "<h3>" + product.name + "</h3>" +
            "<p>Category: " + product.category + "</p>" +
            "<p>Price: ₹" + product.price + "</p>" +
            "<p>Rating: ⭐ " + product.rating + "</p>";

        container.appendChild(card);
    });
}

// ==========================
// PAGE LOAD
// ==========================

window.onload = function() {

    displayTasks();

    displayProducts();
};