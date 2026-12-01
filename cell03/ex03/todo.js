const list = document.getElementById("ft_list");
const newButton = document.getElementById("new");
const cookieName = "ft_todo_list";

function saveTasks() {
    const tasks = Array.from(list.children, function (item) {
        return item.textContent;
    });

    const data = encodeURIComponent(JSON.stringify(tasks));

    document.cookie = cookieName + "=" + data
        + "; max-age=31536000; path=/; SameSite=Lax";

    if (!document.cookie.split("; ").includes(cookieName + "=" + data)) {
        console.warn("Unable to save tasks in cookie.");
    }
}

function createTask(text, insertAtTop) {
    const item = document.createElement("div");

    item.className = "todo-item";
    item.textContent = text;

    item.addEventListener("click", function () {
        if (confirm("Do you want to remove this task?")) {
            item.remove();
            saveTasks();
        }
    });

    if (insertAtTop) {
        list.prepend(item);
    } else {
        list.appendChild(item);
    }
}

function loadTasks() {
    const cookies = document.cookie.split("; ");

    const savedCookie = cookies.find(function (cookie) {
        return cookie.startsWith(cookieName + "=");
    });

    if (!savedCookie) {
        return;
    }

    try {
        const data = savedCookie.slice(cookieName.length + 1);
        const tasks = JSON.parse(decodeURIComponent(data));

        if (Array.isArray(tasks)) {
            tasks.forEach(function (task) {
                if (typeof task === "string") {
                    createTask(task, false);
                }
            });
        }
    } catch (error) {
        console.error("Unable to load tasks.", error);
    }
}

newButton.addEventListener("click", function () {
    const text = prompt("Enter a new TO DO:");

    if (text === null || text.trim() === "") {
        return;
    }

    createTask(text.trim(), true);
    saveTasks();
});

loadTasks();
