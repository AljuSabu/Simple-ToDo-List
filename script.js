const input = document.querySelector("#input")
const btn = document.querySelector("#btn")
const taskList = document.querySelector("#taskList")

btn.addEventListener("click",(event)=>{
    event.preventDefault()
    let task = input.value.trim()
    if(task===""){
        alert("Plese Enter a Task")
        return
    }

    //Task Creation
    const li = document.createElement("li")
    li.classList.add("w-120","flex","justify-between","items-center","text-2xl","p-4","mt-5")

    const taskText = document.createElement("span")
    taskText.textContent = task

    //Update button
    const updateButton = document.createElement("button")
    updateButton.textContent = "Update"
    updateButton.classList.add("flex","justify-center","items-center","p-2","text-white","bg-blue-500","text-base","mr-5","rounded-xl")

    //Delete button
    const delButton = document.createElement("button")
    delButton.textContent = "Delete"
    delButton.classList.add("flex","justify-center","items-center","p-2","text-white","bg-red-500","text-base","rounded-xl")

    const divForBtn = document.createElement("div")
    divForBtn.classList.add("flex")
    divForBtn.appendChild(updateButton)
    divForBtn.appendChild(delButton)

    //Addind inside li
    li.appendChild(taskText)
    li.appendChild(divForBtn)
    
    //Add li inside ul
    taskList.appendChild(li)

    //Clear input text
    input.value = ""

    //Delete task
    delButton.addEventListener("click",()=>{
        li.remove()
    })

    //Update task
    updateButton.addEventListener("click",()=>{
        const newTask = prompt("Edit your Task",taskText.textContent)
        if(newTask !== null && newTask !== "")
            taskText.textContent = newTask
    })


})