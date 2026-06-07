const input = document.getElementById('taskInput')

const button = document.getElementById('addBtn')

const taskList = document.getElementById('taskList')

button.addEventListener('click', () => {

    const task = input.value

    if (task !== '') {

        const li = document.createElement('li')

        li.textContent = task

        taskList.appendChild(li)

        input.value = ''

    }

})