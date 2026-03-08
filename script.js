// TODO LIST

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

showTasks();

function addTask(){

let input=document.getElementById("taskInput");

if(!input) return;

tasks.push(input.value);

localStorage.setItem("tasks",JSON.stringify(tasks));

input.value="";

showTasks();
}

function showTasks(){

let list=document.getElementById("taskList");

if(!list) return;

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=`
${task}
<button onclick="deleteTask(${index})">X</button>
`;

list.appendChild(li);

});
}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem("tasks",JSON.stringify(tasks));

showTasks();
}


// PRODUCTS

let productList=[
{name:"Laptop",price:60000,category:"electronics"},
{name:"Mobile",price:20000,category:"electronics"},
{name:"T-Shirt",price:500,category:"clothes"},
{name:"Jacket",price:1500,category:"clothes"}
];

if(document.getElementById("products")){
displayProducts(productList);
}

function displayProducts(data){

let container=document.getElementById("products");

container.innerHTML="";

data.forEach((p)=>{
container.innerHTML+=`
<div class="product">
<h4>${p.name}</h4>
<p>₹${p.price}</p>
</div>
`;
});
}

function filterProducts(){

let value=document.getElementById("filter").value;

if(value=="all"){
displayProducts(productList);
}else{
let filtered=productList.filter(p=>p.category==value);
displayProducts(filtered);
}
}

function sortProducts(){

let value=document.getElementById("sort").value;

let sorted=[...productList];

if(value=="low"){
sorted.sort((a,b)=>a.price-b.price);
}

if(value=="high"){
sorted.sort((a,b)=>b.price-a.price);
}

displayProducts(sorted);
}