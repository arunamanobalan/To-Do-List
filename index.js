document.addEventListener('DOMContentLoaded', () => {

   const add = document.getElementById("add");
   const taskList = document.getElementById("task-items");

   const addTask = () => {

       const taskText = add.value.trim();

       if (!taskText) {
           alert("Please add your task");
           return;
       }

       const li = document.createElement("li");

       li.innerHTML = `
           <input type="checkbox">
           <span>${taskText}</span>
           <div class="task-buttons">
               <button class="edit-btn">
                   <i class="fa-solid fa-pen-to-square"></i>
               </button>
               <button class="delete-btn">
                   <i class="fa-solid fa-trash"></i>
               </button>
           </div>
       `;

       const checkbox = li.querySelector("input");
       const editBtn = li.querySelector(".edit-btn");
       const deleteBtn = li.querySelector(".delete-btn");

         // Checkbox event to move between pending and completed
            checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
            li.querySelector("span").style.textDecoration = "line-through";
         } else {
         li.querySelector("span").style.textDecoration = "none";
         }
      });
      
       editBtn.addEventListener("click", () => {
           if (!checkbox.checked) {
               add.value = li.querySelector("span").textContent;
               li.remove();
           }
       });

       deleteBtn.addEventListener("click", () => {
           li.remove();
       });

       taskList.appendChild(li);
       add.value = "";
   };

   document.querySelector(".input-area").addEventListener("submit", (e) => {
       e.preventDefault();
       addTask();
   });
});
