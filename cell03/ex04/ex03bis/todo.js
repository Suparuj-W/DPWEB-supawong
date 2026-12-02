$(function () {
    const list = $("#ft_list");
    const newButton = $("button, input[type='button']").first();
    const cookieName = "discovery_todo_jquery";

    function saveTasks() {
        const tasks = list.children("div").map(function () {
            return $(this).text();
        }).get();

        const data = encodeURIComponent(JSON.stringify(tasks));

        document.cookie =
            cookieName + "=" + data +
            "; max-age=31536000; path=/; SameSite=Lax";
    }

    function createTask(text, insertAtTop) {
        const item = $("<div>")
            .addClass("todo-item")
            .text(text);

        item.on("click", function () {
            if (confirm("Do you want to remove this task?")) {
                $(this).remove();
                saveTasks();
            }
        });

        if (insertAtTop) {
            list.prepend(item);
        } else {
            list.append(item);
        }
    }

    function loadTasks() {
        const cookies = document.cookie.split(/;\s*/);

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
                $.each(tasks, function (index, task) {
                    if (typeof task === "string") {
                        createTask(task, false);
                    }
                });
            }
        } catch (error) {
            console.error("Unable to load tasks.", error);
        }
    }

    newButton.on("click", function (event) {
        event.preventDefault();

        const text = prompt("Enter a new TO DO:");

        if (text === null || text.trim() === "") {
            return;
        }

        createTask(text.trim(), true);
        saveTasks();
    });

    loadTasks();
});
