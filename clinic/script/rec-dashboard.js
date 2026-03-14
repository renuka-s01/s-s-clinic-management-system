let tokenNumber = 1;


let patients = [];

function addPatient(){

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
let disease = document.getElementById("disease").value;

if(name === "" || age === "" || disease === ""){
alert("Please fill all fields");
return;
}

let patient = {

token: tokenNumber++,
name: name,
age: age,
disease: disease

};

patients.push(patient);

displayPatients();

}

function displayPatients(){

let table = document.getElementById("patientTable");

table.innerHTML="";

patients.forEach((p,index)=>{

table.innerHTML += `

<tr>

<td>${p.token}</td>
<td>${p.name}</td>
<td>${p.age}</td>
<td>${p.disease}</td>

<td>
<input type="number" id="bill-${index}" placeholder="Amount">
</td>

<td>

<button class="bill-btn" onclick="generateBill(${index})">
Generate Bill
</button>

</td>

</tr>

`;

});

}

function generateBill(index){

let amount = document.getElementById(`bill-${index}`).value;

if(amount === ""){
alert("Enter bill amount");
return;
}

let tax = amount * 0.05;

let total = Number(amount) + tax;

alert("Bill Generated\n\nAmount: ₹"+amount+"\nTax: ₹"+tax+"\nTotal: ₹"+total);

}

function logout(){

window.location.href = "login.html";

}