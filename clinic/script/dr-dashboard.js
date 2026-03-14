

window.savePrescription = async function(id){

const pres = document.getElementById(`pres-${id}`).value;

if(!pres){
alert("Enter prescription first");
return;
}

const patientRef = ref(database, "patients/" + id);

const snap = await get(patientRef);
const patient = snap.val();

let history = patient.history || [];

history.push(pres);

await update(patientRef,{
history: history
});

alert("Prescription saved");

}


window.viewHistory = async function(id){

const patientRef = ref(database, "patients/" + id);

const snap = await get(patientRef);

const patient = snap.val();

const history = patient.history || [];

if(history.length === 0){
alert("No history found");
}else{
alert("Patient History:\n\n" + history.join("\n"));
}

}


function logout(){
window.location.href = "login.html";

}

