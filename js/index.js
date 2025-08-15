const frm = document.querySelector("form")
const tarefasContainer = document.querySelector("#tarefas-container")

// Referências das colunas Kanban
const backlogTasks = document.querySelector("#backlog-tasks")
const inProgressTasks = document.querySelector("#inprogress-tasks")
const doneTasks = document.querySelector("#done-tasks")

// Referências dos contadores
const backlogCounter = document.querySelector("#backlog-counter")
const inProgressCounter = document.querySelector("#inprogress-counter")
const doneCounter = document.querySelector("#done-counter")

// Referências dos campos do formulário
const inTarefa = document.querySelector("#inTarefa")
const inData = document.querySelector("#inData")
const inPrioridade = document.querySelector("#inPrioridade")
const inCategoria = document.querySelector("#inCategoria")

// Variáveis para drag and drop
let draggedElement = null
let draggedIndex = -1
let draggedColumn = null

// Definir data mínima como hoje
inData.min = new Date().toISOString().split('T')[0]

frm.addEventListener("submit", (e) => {
  e.preventDefault()

  const tarefa = inTarefa.value.trim()
  const data = inData.value
  const prioridade = inPrioridade.value
  const categoria = inCategoria.value

  if (tarefa === "") return

  const taskItem = createTaskItem(tarefa, data, prioridade, categoria)

  // Adiciona ao backlog por padrão
  backlogTasks.appendChild(taskItem)

  // Atualiza contadores
  updateCounters()

  // Verifica datas de vencimento
  checkDueDates()

  // Limpa o formulário
  inTarefa.value = ""
  inData.value = ""
  inPrioridade.value = "normal"
  inCategoria.value = "work"
  inTarefa.focus()
})

// Função para criar um item de tarefa
function createTaskItem(text, data, prioridade, categoria) {
  const taskItem = document.createElement("div")
  taskItem.className = "task-item"

  // Cria o handle de arrastar
  const dragHandle = document.createElement("div")
  dragHandle.className = "drag-handle"
  dragHandle.innerHTML = "⋮⋮"

  // Cria o conteúdo da tarefa
  const taskContent = document.createElement("div")
  taskContent.className = "task-content"

  // Título da tarefa
  const taskTitle = document.createElement("div")
  taskTitle.className = "task-title"
  taskTitle.textContent = text

  // Meta informações (data e tags)
  const taskMeta = document.createElement("div")
  taskMeta.className = "task-meta"

  // Data de vencimento
  if (data) {
    const taskDate = document.createElement("div")
    taskDate.className = "task-date"
    taskDate.textContent = formatDate(data)
    taskDate.dataset.date = data


    const today = new Date()
    const dueDate = new Date(data)
    const diffTime = dueDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) {
      taskDate.classList.add('overdue')
    } else if (diffDays === 0) {
      taskDate.classList.add('due-today')
    }

    taskMeta.appendChild(taskDate)
  }


  const taskTags = document.createElement("div")
  taskTags.className = "task-tags"


  const priorityTag = document.createElement("span")
  priorityTag.className = `task-tag ${prioridade}`
  priorityTag.textContent = getPriorityText(prioridade)
  taskTags.appendChild(priorityTag)


  const categoryTag = document.createElement("span")
  categoryTag.className = `task-tag ${categoria}`
  categoryTag.textContent = getCategoryText(categoria)
  taskTags.appendChild(categoryTag)

  taskMeta.appendChild(taskTags)


  taskContent.appendChild(taskTitle)
  taskContent.appendChild(taskMeta)
  taskItem.appendChild(taskContent)
  taskItem.appendChild(dragHandle)


  setupDragAndDrop(taskItem)

  return taskItem
}


function formatDate(dateString) {
  const date = new Date(dateString)
  const today = new Date()
  const diffTime = date - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return "Vence hoje"
  } else if (diffDays === 1) {
    return "Vence amanhã"
  } else if (diffDays === -1) {
    return "Venceu ontem"
  } else if (diffDays < 0) {
    return `Venceu há ${Math.abs(diffDays)} dias`
  } else {
    return `Vence em ${diffDays} dias`
  }
}


function getPriorityText(prioridade) {
  const texts = {
    'urgent': 'Urgente',
    'important': 'Importante',
    'normal': 'Normal',
    'low': 'Baixa'
  }
  return texts[prioridade] || 'Normal'
}


function getCategoryText(categoria) {
  const texts = {
    'work': 'Trabalho',
    'personal': 'Pessoal'
  }
  return texts[categoria] || 'Trabalho'
}


function checkDueDates() {
  const allTasks = [...backlogTasks.children, ...inProgressTasks.children, ...doneTasks.children]

  allTasks.forEach(task => {
    const dateElement = task.querySelector('.task-date')
    if (dateElement && dateElement.dataset.date) {
      const dueDate = new Date(dateElement.dataset.date)
      const today = new Date()
      const diffTime = dueDate - today
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))


      dateElement.classList.remove('overdue', 'due-today')


      if (diffDays < 0) {
        dateElement.classList.add('overdue')
      } else if (diffDays === 0) {
        dateElement.classList.add('due-today')
      }


      dateElement.textContent = formatDate(dateElement.dataset.date)
    }
  })
}


function setupDragAndDrop(element) {
  element.draggable = true

  element.addEventListener('dragstart', handleDragStart)
  element.addEventListener('dragend', handleDragEnd)
  element.addEventListener('dragover', handleDragOver)
  element.addEventListener('drop', handleDrop)
  element.addEventListener('dragenter', handleDragEnter)
  element.addEventListener('dragleave', handleDragLeave)
}


function handleDragStart(e) {
  draggedElement = this
  draggedColumn = this.parentElement
  draggedIndex = Array.from(draggedColumn.children).indexOf(this)
  this.classList.add('dragging')
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/html', this.outerHTML)
}

function handleDragEnd(e) {
  this.classList.remove('dragging')
  draggedElement = null
  draggedIndex = -1
  draggedColumn = null
}

function handleDragOver(e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
}

function handleDragEnter(e) {
  e.preventDefault()
  if (this !== draggedElement) {
    this.classList.add('drag-over')
  }
}

function handleDragLeave(e) {
  this.classList.remove('drag-over')
}

function handleDrop(e) {
  e.preventDefault()
  this.classList.remove('drag-over')

  if (draggedElement && this !== draggedElement) {
    const dropColumn = this.parentElement
    const dropIndex = Array.from(dropColumn.children).indexOf(this)


    draggedColumn.removeChild(draggedElement)


    if (draggedIndex < dropIndex) {

      dropColumn.insertBefore(draggedElement, this.nextSibling)
    } else {

      dropColumn.insertBefore(draggedElement, this)
    }


    updateCounters()


    saveTarefasOrder()
  }
}


function updateCounters() {
  backlogCounter.textContent = backlogTasks.children.length
  inProgressCounter.textContent = inProgressTasks.children.length
  doneCounter.textContent = doneTasks.children.length
}


function saveTarefasOrder() {
  const data = {
    backlog: Array.from(backlogTasks.children).map(task => ({
      text: task.querySelector('.task-title').textContent,
      date: task.querySelector('.task-date')?.dataset.date || '',
      prioridade: getPriorityFromTask(task),
      categoria: getCategoryFromTask(task)
    })),
    inProgress: Array.from(inProgressTasks.children).map(task => ({
      text: task.querySelector('.task-title').textContent,
      date: task.querySelector('.task-date')?.dataset.date || '',
      prioridade: getPriorityFromTask(task),
      categoria: getCategoryFromTask(task)
    })),
    done: Array.from(doneTasks.children).map(task => ({
      text: task.querySelector('.task-title').textContent,
      date: task.querySelector('.task-date')?.dataset.date || '',
      prioridade: getPriorityFromTask(task),
      categoria: getCategoryFromTask(task)
    }))
  }

  localStorage.setItem("tarefasKanban", JSON.stringify(data))
}


function getPriorityFromTask(task) {
  const priorityTag = task.querySelector('.task-tag')
  if (priorityTag) {
    if (priorityTag.classList.contains('urgent')) return 'urgent'
    if (priorityTag.classList.contains('important')) return 'important'
    if (priorityTag.classList.contains('low')) return 'low'
  }
  return 'normal'
}


function getCategoryFromTask(task) {
  const categoryTag = task.querySelectorAll('.task-tag')[1]
  if (categoryTag) {
    if (categoryTag.classList.contains('personal')) return 'personal'
  }
  return 'work'
}


function loadTarefas() {
  const saved = localStorage.getItem("tarefasKanban")
  if (saved) {
    const data = JSON.parse(saved)


    data.backlog.forEach(taskData => {
      const taskItem = createTaskItem(taskData.text, taskData.date, taskData.prioridade, taskData.categoria)
      backlogTasks.appendChild(taskItem)
    })


    data.inProgress.forEach(taskData => {
      const taskItem = createTaskItem(taskData.text, taskData.date, taskData.prioridade, taskData.categoria)
      inProgressTasks.appendChild(taskItem)
    })


    data.done.forEach(taskData => {
      const taskItem = createTaskItem(taskData.text, taskData.date, taskData.prioridade, taskData.categoria)
      doneTasks.appendChild(taskItem)
    })

    updateCounters()
    checkDueDates()
  }
}

frm.btSelecionar.addEventListener("click", () => {

  const allTasks = [...backlogTasks.children, ...inProgressTasks.children, ...doneTasks.children]

  if (allTasks.length == 0) {
    alert("Não há tarefas para selecionar")
    return
  }

  let aux = -1

  for (let i = 0; i < allTasks.length; i++) {
    if (allTasks[i].className.includes("tarefa-selecionada")) {
      allTasks[i].className = allTasks[i].className.replace("tarefa-selecionada", "")
      aux = i
      break
    }
  }

  if (aux == allTasks.length - 1) {
    aux = -1
  }


  const nextTarefa = allTasks[aux + 1]
  nextTarefa.className += " tarefa-selecionada"
})

frm.btRetirar.addEventListener("click", () => {

  const allTasks = [...backlogTasks.children, ...inProgressTasks.children, ...doneTasks.children]

  let aux = -1


  allTasks.forEach((tarefa, i) => {
    if (tarefa.className.includes("tarefa-selecionada")) {
      aux = i
    }
  })

  if (aux == -1) {
    alert("Selecione uma tarefa para removê-la...")
    return
  }


  const tarefaText = allTasks[aux].querySelector('.task-title').textContent
  if (confirm(`Confirma Exclusão de "${tarefaText}"?`)) {
    allTasks[aux].remove()
    updateCounters()
    saveTarefasOrder()
  }
})

frm.btGravar.addEventListener("click", () => {
  const allTasks = [...backlogTasks.children, ...inProgressTasks.children, ...doneTasks.children]

  if (allTasks.length == 0) {
    alert("Não há tarefas para serem salvas")
    return
  }

  saveTarefasOrder()
  alert("Ok! Tarefas Salvas")
})


function setupColumnDropZones() {
  [backlogTasks, inProgressTasks, doneTasks].forEach(column => {
    column.addEventListener('dragover', (e) => {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'move'
    })

    column.addEventListener('drop', (e) => {
      e.preventDefault()

      if (draggedElement && draggedColumn !== column) {

        draggedColumn.removeChild(draggedElement)
        column.appendChild(draggedElement)

        updateCounters()
        saveTarefasOrder()
      }
    })
  })
}


window.addEventListener("load", () => {
  setupColumnDropZones()
  loadTarefas()
  updateCounters()
  checkDueDates()


  setInterval(checkDueDates, 60 * 60 * 1000)
})