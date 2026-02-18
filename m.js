let tasks = [];

function addTask() {
    let input = document.getElementById("input");
    if (input.value === "") return;

    tasks.push({
        id: Date.now(),
        text: input.value,
        checked: false
    });

    input.value = "";
    render();
}

function render() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    tasks.forEach(task => {
        let li = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.checked;
        checkbox.onchange = () => task.checked = checkbox.checked;

        let span = document.createElement("span");
        span.textContent = task.text;

        let btn = document.createElement("button");
        btn.textContent = "delete";
        btn.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            render();
        };

        li.append(checkbox, span, btn);
        list.appendChild(li);
    });
}
