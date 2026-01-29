let tasks = []; // Tableau pour stocker les tâches
let currentFilter = "all";// Filtre actuel

/* Sélection des éléments */
const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const counter = document.querySelector("#counter");
const error = document.querySelector("#error");

/* Activer / désactiver le bouton */
input.addEventListener("input", function () {
    if (input.value.trim() === "") {
        addBtn.disabled = true;
    } else {
        addBtn.disabled = false;
        error.textContent = "";
    }
});

/* Ajouter une tâche */
addBtn.addEventListener("click", function () {
    if (input.value.trim() === "") {
        error.textContent = "Veuillez entrer une tâche";
        return;
    }

    tasks.push({
        text: input.value,
        done: false
    });

    input.value = "";
    addBtn.disabled = true;
    displayTasks();
});

/* Afficher les tâches */
function displayTasks() {
    list.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !task.done;
        });
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.done;
        });
    }

    filteredTasks.forEach(function (task, index) {
        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        /* Checkbox */
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("click", function () {
            task.done = !task.done;
            displayTasks();
        });

        /* Texte */
        const span = document.createElement("span");
        span.textContent = task.text;

        /* Modifier une tâche */
        span.addEventListener("dblclick", function () {
            const newText = prompt("Modifier la tâche :", task.text);
            if (newText !== null && newText.trim() !== "") {
                task.text = newText;
                displayTasks();
            }
        });

        /* Supprimer */
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });

    updateCounter();
}

/* Mettre à jour le compteur */
function updateCounter() {
    const total = tasks.length;
    const remaining = tasks.filter(function (task) {
        return !task.done;
    }).length;

    counter.textContent = "Total : " + total + " | Restantes : " + remaining;
}

/* Filtrer les tâches */
function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}
 






