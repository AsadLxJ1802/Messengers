let elList  = document.querySelector(".list")
let elform =document.querySelector(".todo-form")
let elModalWrapper = document.querySelector(".model-wrapper")
let elModalInner = document.querySelector(".modal-inner")


// Modal code
function showModal(active) {
    if (active) {
        elModalWrapper.classList.remove("scale-[0]")
        elModalWrapper.classList.add("scale-[1]")
    }else{
        elModalWrapper.classList.add("scale-[0]")
        elModalWrapper.classList.remove("scale-[1]")
    }
}
elModalWrapper.addEventListener("click", (evt) => evt.target.id == "wrapper" && showModal())
// Modal code


// Render Part Start
function renderTodos(arr, list) {
    list.innerHTML = null
    arr.forEach( item => {

        let elitem = document.createElement("li")
        elitem.innerHTML = `
        <li class="p-[20px]  rounded-md  bg-slate-300    ">
            <h2 class="text-[20px] text-bold p-2 bg-white/40 rounded-[10px] text-center mb-[10px]">Messengers</h2>
            <p class="text-[20px]   border-b-[1px] border-white/20 mb-[30px]">💬: ${item.content}</p>        
            <div class="text-end">
                <button onclick="hendleUpdateBtn('${item.id}')" class="bg-white/20 border-transparent shadow-[0_0_10px_0_#0000003b] py-2 px-3 rounded-[10px] border-[2px]"><img src="./images/edit.png" alt="edit" width="20" height="20"></button>
                <button onclick="hendleDeleteBtn('${item.id}')" class="bg-white/20 border-transparent shadow-[0_0_10px_0_#0000003b] py-2 px-3 rounded-[10px] border-[2px]"><img src="./images/delete.png" alt="edit" width="20" height="20"></button>
                <button onclick="hendleReadBtn('${item.content}')" class="bg-white/20 border-transparent shadow-[0_0_10px_0_#0000003b] py-2 px-3 rounded-[10px] border-[2px]"><img src="./images/open-book.png" alt="edit" width="20" height="20"></button>
            </div> 
        </li>       
        `
        list.appendChild(elitem )
    })
}
// Render Part End

// Alltods Part Start
function getAlltods() {
    axios.get("http://localhost:3000/todos").then(res => renderTodos(res.data, elList))
}
getAlltods()
// Alltods Part Start



// Delete Part Start 
function hendleDeleteBtn(id) {
    showModal(true)
    elModalInner.classList.remove("h-[300px]")
    elModalInner.classList.add("h-[150px]")
    elModalInner.innerHTML= `
        <h2 class="text-center fond-bold text-[20px] mb-[20px]">Do you really want to fly?</h2>
        <div class="flex items-center gap-[10px]">
            <button onclick="hendleClickCloseBtn()" class="p-3 bg-green-600 w-full   rounded-[10px] ">Close</button>
            <button onclick="hendleClickDeleteBtn('${id}')" class="p-3 bg-red-600 w-full  rounded-[10px] ">Delete</button>
        </div>
    `    
}
function hendleClickDeleteBtn(id) {
    axios.delete(`http://localhost:3000/todos/${id}`)
    showModal(false) 
         
}

function hendleClickCloseBtn() {
    showModal(false)
}
// Delete Part End

elform.addEventListener("submit", (evt) => {
    evt.preventDefault()
    const data = {
        content: evt.target.todo.value
    }
    axios.post("http://localhost:3000/todos", data)
})


// Update Part Start
function hendleUpdateBtn(id) {
    showModal(true);
    axios.get(`http://localhost:3000/todos/${id}`).then(res => {
        elModalInner.innerHTML = `
            <h2 class="text-center fond-bold text-[20px] mb-[10px]">Update Messengers</h2>
            <form  autocomplete="off">
            <input  name="todo" value="${res.data.content}" class="w-full update-value bg-white focus:border-transparent mb-[20px] py-2 pl-2 pr-[155px] border-[2px] rounded-[10px]" type="text" required >
                <div class="flex items-center gap-[10px]">
                    <button onclick="hendleClickCloseBtn()" class="p-3 bg-green-600 w-full rounded-[10px]">Close</button>
                    <button onclick="hendleClickUpdateeBtn('${res.data.id}')" class="p-3 bg-[#F54927] w-full rounded-[10px]">Update</button>
                </div>
            </form>
        `;
    });
}

function hendleClickUpdateeBtn(id) {
    const elUpdateInput = document.querySelector(".update-value");
    
    const data = {
        content: elUpdateInput.value
    };

    axios.patch(`http://localhost:3000/todos/${id}`, data)
            showModal(false);       
}

// Update Part End

// Read Part Start

function hendleReadBtn(id) {
    alert(id)
    
}
// Read Part End
