document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

  <h1>Todo App</h1>

  <input id="taskInput" type="text" placeholder="Enter task">

  <button id="addBtn">Add</button>

  <ul id="taskList"></ul>

`

const input = document.getElementById('taskInput') as HTMLInputElement

const button = document.getElementById('addBtn') as HTMLButtonElement

const taskList = document.getElementById('taskList') as HTMLUListElement

button.addEventListener('click', () => {

  const task = input.value

  if (task !== '') {

    const li = document.createElement('li')

    li.textContent = task

    taskList.appendChild(li)

    input.value = ''

  }

})