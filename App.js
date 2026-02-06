 const taskForm=document.getElementById("task-form");
  const taskList=document.getElementById("task-list");

 // counter variable to track the task index

   let taskindex = 1;


//   console.log(taskForm,taskList);

   taskForm.addEventListener("submit", function(event){
    event.preventDefault();

     const taskInput=document.getElementById("task-input");
     const tasktext=taskInput.value.trim();

    //  console.log(tasktext);
     

    
     if(tasktext !==""){
       // create a new list item
       const taskItem = document.createElement("li");
       taskItem.classList.add("task-item");
       taskItem.textContent = `${taskindex} - ${tasktext}`;
       
       // Appenend the track item to the task  list
       taskList.appendChild(taskItem);
      // Increment the task index

      taskindex++;

      taskInput.value = "";

     }
     });

     