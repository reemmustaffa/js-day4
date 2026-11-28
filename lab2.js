 students = [
  { fname:"Ahmed", lname:"Ali", crs:"JavaScript", phone:"01011111111", email:"ahmed@mail.com", grade:"A" },
  { fname:"Sara", lname:"Hassan", crs:"React", phone:"01122222222", email:"sara@mail.com", grade:"B+" },
  { fname:"Omar", lname:"Mostafa", crs:"Node.js", phone:"01233333333", email:"omar@mail.com", grade:"A-" },
  { fname:"Laila", lname:"Yousef", crs:"Python", phone:"01044444444", email:"laila@mail.com", grade:"A" },
  { fname:"Yassin", lname:"Mahmoud", crs:"MongoDB", phone:"01155555555", email:"yassin@mail.com", grade:"B" }
];

//select
var stds=document.querySelector("#stds");

//form
var form=document.querySelector(".form");

var fname=document. querySelector("#fname");
var lname=document. querySelector("#lname");
var course=document. querySelector("#course");
var grade=document. querySelector("#grade");
var phone=document. querySelector("#phone");
var email=document. querySelector("#email");

//buttons
var edit=document.querySelector("#edit");
var del=document.querySelector("#delete");


for(var i=0;i<students.length;i++) {

  var ch=document.createElement("option")
  ch.innerText=students[i].fname+" "+students[i].lname;
  ch.value=i;

  stds.appendChild(ch);
}


stds.addEventListener("change",function(){
  form.style.display="block";
  var selectedIndex=this.value;
  fname.value=students[selectedIndex].fname;
  lname.value=students[selectedIndex].lname;
  course.value=students[selectedIndex].crs;
  grade.value=students[selectedIndex].grade;
  phone.value=students[selectedIndex].phone;
  email.value=students[selectedIndex].email;
})


function displayStudents(){

    stds.innerHTML = `<option value="">-Choose Student-</option>`;

    for(var i=0; i<students.length; i++){

        var ch = document.createElement("option");

        ch.innerText = students[i].fname + " " + students[i].lname;
        ch.value = i;

        stds.appendChild(ch);
    }
}


edit.addEventListener("click",function(){

  var selectedIndex=parseInt(stds.value);
  students[selectedIndex].fname= fname.value;
  students[selectedIndex].lname=lname.value;
  students[selectedIndex].crs=course.value;
  students[selectedIndex].grade=grade.value;
  students[selectedIndex].phone=phone.value;
  students[selectedIndex].email=email.value;

  stds.innerHTML="";
    displayStudents();
  stds.value=selectedIndex;
  alert("Student updated successfully✅");
})

del.addEventListener("click",function(){
 
  var confirmDelete=confirm("Are you sure you want to delete this student ");
  var selelectedIndex=parseInt(stds.value);

  if(confirmDelete){
    students.splice(selelectedIndex,1);
    stds.innerHTML="";
    displayStudents();

  form.style.display="none";
  // stds.value=""; 
  }


})