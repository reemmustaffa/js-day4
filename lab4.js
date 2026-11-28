var add=document.getElementById("add");
var task=document.getElementById("task");
var list=document.querySelector(".list");


add.addEventListener("click",function(){
    console.log(task.value);
   if(task.value.trim() === "") return;
    var ele=document.createElement("p");
    var btn=document.createElement("button");
    var con=document.createElement("div");

    con.classList.add("con");
    ele.classList.add("ele");
    btn.classList.add("delete");

    ele.innerText=task.value;
    btn.innerText="Delete";
    task.value=" ";

    con.appendChild(ele);
    con.appendChild(btn);
    list.appendChild(con);


    //actions
    ele.addEventListener("click",function(e){
        
        if(ele.style.textDecoration=="line-through"){
            ele.style.textDecoration="none"
        } else{
        ele.style.textDecoration = "line-through";
    }

    })
    btn.addEventListener("click",function(){
        list.removeChild(con);
    })


})