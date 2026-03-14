let patients = [
{token:1,name:"Rahul",age:30,disease:"Fever",history:[]},
{token:2,name:"Priya",age:25,disease:"Cold",history:[]}
];

function loadPatients(){

let table = document.getElementById("patientTable");

table.innerHTML="";

patients.forEach((patient,index)=>{

table.innerHTML += `

<tr>

<td>${patient.token}</td>

<td>${patient.name}</td>

<td>${patient.age}</td>

<td>${patient.disease}</td>

<td>
<input type="text" id="prescription-${index}" placeholder="Enter prescription">
</td>

<td>

<button class="save-btn" onclick="addPrescription(${index})">
Save
</button>

<button class="history-btn" onclick="viewHistory(${index})">
History
</button>

</td>

</tr>

`;

});

}

function addPrescription(index){

let prescription = document.getElementById(`prescription-${index}`).value;

if(prescription === ""){
alert("Enter prescription first");
return;
}

patients[index].history.push(prescription);

alert("Prescription saved");

}

function viewHistory(index){

let history = patients[index].history;

if(history.length === 0){
alert("No history found");
return;
}

alert("Patient History:\n\n" + history.join("\n"));

}

function logout(){

window.location.href = "login.html";

}

loadPatients();