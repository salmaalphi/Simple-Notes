const notesContair=document.querySelector(".notes-container");
const creatBtn=document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");


function showNotes(){
    notesContair.innerHTML = localStorage.getItem("notes");
}
showNotes();


function updateStorage() {
    localStorage.setItem("notes", notesContair.innerHTML);
}




creatBtn.addEventListener("click",()=>{
    let inputBox=document.createElement("p");
    let img = document.createElement("img");
    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");
    img.src= "delete icon.png";
    notesContair.appendChild(inputBox).appendChild(img);
})
notesContair.addEventListener("click", function (e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updateStorage();
    }
    else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt =>{
            nt.onkeyup = function(){
                updateStorage();
            }
        })
    }
})

document.addEventListener("keydown", event =>{
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})