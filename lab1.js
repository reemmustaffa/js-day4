var btns=document.querySelectorAll(".box button");

btns.forEach(function(btn){
    btn.onclick=function(){
        let command = btn.parentElement.nextElementSibling;
        navigator.clipboard.writeText(command.innerText);
        btn.textContent="copied";
       setTimeout(function(){
           btn.textContent="copy";
       },500)
        
    }
})

var textArea=document.querySelector("textarea");
var style=document.createElement('style');

document.head.appendChild(style);

textArea.addEventListener('input',function(){
    style.innerHTML=this.value;
})



    
