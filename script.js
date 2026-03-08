let currentStep = 0;

const steps = document.querySelectorAll(".step-section");
const stepIndicators = document.querySelectorAll(".step");
const progressBar = document.getElementById("progressBar");

function showStep(){

steps.forEach((step,i)=>{
step.classList.toggle("active", i === currentStep);
});

stepIndicators.forEach((step,i)=>{
step.classList.toggle("active", i <= currentStep);
});

progressBar.style.width = ((currentStep)/(steps.length-1))*100 + "%";

}

function nextStep(){

if(currentStep < steps.length-1){

currentStep++;

showStep();

}

}

showStep();

function calculateLoan(){

let amount = document.getElementById("amount").value;
let interest = document.getElementById("interest").value;
let months = document.getElementById("months").value;

let interestAmount = amount*(interest/100);

let total = parseInt(amount)+interestAmount;

let monthly = total/months;

document.getElementById("result").innerHTML=

"Riba: "+interestAmount.toFixed(0)+" Tsh<br>"+
"Jumla ya kulipa: "+total.toFixed(0)+" Tsh<br>"+
"Marejesho kwa mwezi: "+monthly.toFixed(0)+" Tsh";

}

document.getElementById("idupload").addEventListener("change",function(){

let reader = new FileReader();

reader.onload = function(e){

document.getElementById("preview").src = e.target.result;

}

reader.readAsDataURL(this.files[0]);

});

function sendWhatsApp(){

let name=document.getElementById("name").value;
let region=document.getElementById("region").value;
let phone=document.getElementById("phone").value;
let amount=document.getElementById("amount").value;

let message =
"MAOMBI YA MKOPO PESA-X %0A"+
"Jina: "+name+"%0A"+
"Mkoa: "+region+"%0A"+
"Simu: "+phone+"%0A"+
"Kiasi cha mkopo: "+amount;

window.open("https://wa.me/254103113917?text="+message);

}