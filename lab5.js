var students = [
  { name: "Ali", age: 20, Crs: "CS" },
  { name: "Sara", age: 22, Crs: "Math" },
  { name: "Omar", age: 19, Crs: "Physics" },
  { name: "Laila", age: 21, Crs: "CS" },
  { name: "Hassan", age: 23, Crs: "Engineering" },
  { name: "Mona", age: 20, Crs: "Biology" },
  { name: "Kareem", age: 24, Crs: "Math" },
  { name: "Noor", age: 18, Crs: "CS" }
];


var user=document.getElementById("user");
var sort=document.getElementById("sort");
var tableContainer=document.getElementById("tableContainer");

function displayAllStudents(arr){
    var table=`
        <table border="1">
        <tr>
        <th>Name</th>
        <th>Age</th>
        <th>Course</th>
        </tr>
       
        `;

        for(var i=0;i<arr.length;i++){
            table+=`
                <tr>
                <td>${arr[i].name}</td>
                <td>${arr[i].age}</td>
                <td>${arr[i].Crs}</td>
                </tr>
                `
        }

        table+=` </table>`;
        tableContainer.innerHTML=table;
}

displayAllStudents(students);





user.addEventListener("input",function(e){
   var searchValue = e.target.value.toLowerCase();

    var newArr = students.filter(function(ele) {

        return ele.name.toLowerCase().includes(searchValue) ||
               ele.Crs.toLowerCase().includes(searchValue);

})
       displayAllStudents(newArr);
 })

sort.addEventListener("change",function(e){
    console.log(e.target.value);

    var newArr=students.slice();

    if(e.target.value=="1"){
        newArr.sort(function(a,b){
            return a.age-b.age;
        })
      
    }else if(e.target.value=="2"){
        newArr.sort(function(a,b){
            if(a.name.toLowerCase() > b.name.toLowerCase()) {
                return 1;
            }
            else if(a.name.toLowerCase() < b.name.toLowerCase()) {
                return -1;
            }else {
                return 0;
            }

        })
        
    }
      displayAllStudents(newArr);
})