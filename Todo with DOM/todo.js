let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp= document.querySelector("input");

btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    
    
    let delBtn=document.createElement("button");
    delBtn.innerText= "Delete";
    delBtn.classList.add("delete");


    item.appendChild(delBtn);
    ul.appendChild(item); // Add a task or task under the ul list as a child...
    
    inp.value="";//used for clear a input box
});



// let delBtn=document.querySelectorAll(".delete");// used a eventlistner to perform a delete event
// for(delBtn of delBtn){
//     delBtn.addEventListener("click",function(){
//         let par=this.parentElement;
//         par.remove();
//     });
// };


//used event delegation (bubbling concepts) to perform a deleting function on tasks
ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){ // nodename se pata chlta h ki kis event se delete hoga
        let listitem=event.target.parentElement;
        listitem.remove();
        console.log("deleted");
    }

});