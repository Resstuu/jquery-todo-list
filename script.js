let data = []
let myTodo = $("#myTodo")
let validasiInput = $("#validasi_input")
let checkbox = $("#flexCheckDefault")
let todo = $("#to_do")
let done = $("#done")

$("#submit").on("click", function () {
    if (myTodo.val().trim() === "") {
        validasiInput.html("Please enter a task name")
        return
    }

    validasiInput.html("")

    data.push({
        task_list: myTodo.val().trim(),
        status: checkbox.is(":checked")
    })

    renderTodoList()

    myTodo.val("")
    checkbox.prop("checked", false)
    $('#exampleModal').modal('hide')
})

function deleteList(index) {
    if (confirm("Delete this task?")) {
        data.splice(index, 1)
        renderTodoList()
    }
}

function toggleStatus(index) {
    data[index].status = !data[index].status
    renderTodoList()
}

function renderTodoList() {
    todo.empty()
    done.empty()

    if (data.length === 0) {
        todo.append('<div class="text-muted text-center">No tasks yet</div>')
        done.append('<div class="text-muted text-center">No completed tasks</div>')
        return
    }

    data.forEach((item, index) => {
        const taskElement = `
            <li class="todo-item ${item.status ? 'done-item' : ''}">
                <div class="d-flex justify-content-between align-items-center">
                    <span>${item.task_list}</span>
                    <div>
                        <button class="btn btn-sm ${item.status ? 'btn-warning' : 'btn-success'}" 
                                onclick="toggleStatus(${index})">
                            ${item.status ? '↶' : '✓'}
                        </button>
                        <button class="btn btn-sm btn-danger ms-1" 
                                onclick="deleteList(${index})">
                            ×
                        </button>
                    </div>
                </div>
            </li>
        `

        if (item.status) {
            done.append(taskElement)
        } else {
            todo.append(taskElement)
        }
    })
}

myTodo.on("keypress", function(e) {
    if (e.which === 13) {
        $("#submit").click()
    }
})

$('#exampleModal').on('show.bs.modal', function () {
    validasiInput.html("")
})