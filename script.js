function addtask() {
    let taskinput = document.getElementById("taskinput").value;

    if (taskinput == "") {
        alert("please enter a task");
        return;
    }
    let li = document.createElement("li");
    li.innerHTML = taskinput;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("tasklist").appendChild(li);

    document.getElementById("taskinput").value = "";

    
}