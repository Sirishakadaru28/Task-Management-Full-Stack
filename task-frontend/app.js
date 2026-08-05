const API_URL = "http://localhost:8080/tasks";

function loadTasks() {
    fetch(API_URL)
        .then(response => response.json())
        .then(tasks => {
            const table = document.getElementById("taskTable");
            table.innerHTML = "";

            tasks.forEach(task => {
                table.innerHTML += `
                    <tr>
                        <td>${task.title}</td>
                        <td>${task.description}</td>
                        <td class="${task.status === 'COMPLETED' ? 'completed' : ''}">
                            ${task.status}
                        </td>
                        <td>
                            <button onclick="markCompleted(${task.id})">Complete</button>
                            <button onclick="deleteTask(${task.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function addTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title || !description) {
        alert("Please enter title and description");
        return;
    }

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title,
            description: description,
            status: "PENDING"
        })
    }).then(() => {
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        loadTasks();
    });
}

function markCompleted(id) {
    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            status: "COMPLETED"
        })
    }).then(loadTasks);
}

function deleteTask(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(loadTasks);
}

loadTasks();
