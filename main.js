const themeBtn =
document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="light"){

document.body.classList.add("light");
themeBtn.innerHTML="☀️";

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

themeBtn.innerHTML="☀️";

localStorage.setItem("theme","light");

}else{

themeBtn.innerHTML="🌙";

localStorage.setItem("theme","dark");

}

});

function speakReminder(){

const text =
document.getElementById("reminder").innerText;

speechSynthesis.cancel();

const speech =
new SpeechSynthesisUtterance(text);

speech.lang="en-US";

speech.rate=0.9;

speech.pitch=1;

speech.volume=1;

speechSynthesis.speak(speech);

}

const reminders=[

"Indeed, Allah is with the patient.",
"Verily, in the remembrance of Allah do hearts find rest.",
"And He found you lost and guided you.",
"Allah does not burden a soul beyond what it can bear.",
"Seek help through patience and prayer."

];

const random =
Math.floor(Math.random()*reminders.length);

document.getElementById("reminder").innerText =
reminders[random];