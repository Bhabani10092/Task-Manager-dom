const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const searchInput = document.getElementById("searchInput");
const clearCompleted = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
renderTasks();
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

searchInput.addEventListener("input", renderTasks);

document.querySelectorAll(".filter-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});
clearCompleted.addEventListener("click", ()=>{
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});
function addTask(){
    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text,
        completed:false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function renderTasks(){

    taskList.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    let filteredTasks = tasks.filter(task => {

        const matchesSearch =
        task.text.toLowerCase().includes(search);

        if(currentFilter === "active")
            return !task.completed && matchesSearch;

        if(currentFilter === "completed")
            return task.completed && matchesSearch;

        return matchesSearch;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">
                <button class="complete">✓</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        li.querySelector(".complete")
        .addEventListener("click", ()=>{
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        li.querySelector(".edit")
        .addEventListener("click", ()=>{
            const updated =
            prompt("Edit Task", task.text);

            if(updated){
                task.text = updated;
                saveTasks();
                renderTasks();
            }
        });

        li.querySelector(".delete")
        .addEventListener("click", ()=>{
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);
    });

    taskCount.textContent =
    `${tasks.length} Tasks`;
}

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}