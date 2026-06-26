const prayerGrid =
document.getElementById("prayerGrid");

const locationText =
document.getElementById("location");

const hijriDate =
document.getElementById("hijriDate");

const nextPrayerText =
document.getElementById("nextPrayer");

const countdownText =
document.getElementById("countdown");

let prayerTimes = {};
let nextPrayerName = "";
let nextPrayerTime = "";

navigator.geolocation.getCurrentPosition(
position => {

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

loadPrayerTimes(lat, lon);

},
error => {

locationText.innerText =
"Location permission denied.";

}
);

async function loadPrayerTimes(lat, lon){

try{

const response =
await fetch(
`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`
);

const data =
await response.json();

const timings =
data.data.timings;

prayerTimes = {

Fajr: timings.Fajr,
Dhuhr: timings.Dhuhr,
Asr: timings.Asr,
Maghrib: timings.Maghrib,
Isha: timings.Isha

};

hijriDate.innerText =
`${data.data.date.hijri.day} ${data.data.date.hijri.month.en} ${data.data.date.hijri.year} AH`;

locationText.innerText =
`${lat.toFixed(3)}, ${lon.toFixed(3)}`;

renderPrayerTimes();

findNextPrayer();

setInterval(findNextPrayer,1000);

}catch(err){

prayerGrid.innerHTML =
"Failed to load prayer times.";

}

}

function renderPrayerTimes(){

prayerGrid.innerHTML = "";

for(const prayer in prayerTimes){

const box =
document.createElement("div");

box.className = "prayer-box";

box.innerHTML = `

<h3>${prayer}</h3>

<div class="prayer-time">
${prayerTimes[prayer]}
</div>

`;

prayerGrid.appendChild(box);

}

}

function findNextPrayer(){

const now = new Date();

const prayers = Object.entries(prayerTimes);

let found = false;

for(const [name,time] of prayers){

const [h,m] =
time.split(":");

const prayerDate =
new Date();

prayerDate.setHours(h,m,0);

if(prayerDate > now){

nextPrayerName = name;
nextPrayerTime = prayerDate;

found = true;

break;
}

}

if(!found){

const fajr =
prayerTimes.Fajr;

const [h,m] =
fajr.split(":");

const tomorrow =
new Date();

tomorrow.setDate(
tomorrow.getDate()+1
);

tomorrow.setHours(h,m,0);

nextPrayerName = "Fajr";
nextPrayerTime = tomorrow;
}

nextPrayerText.innerHTML =
`<h3>${nextPrayerName}</h3>`;

updateCountdown();

}

function updateCountdown(){

if(!nextPrayerTime) return;

const now =
new Date();

const diff =
nextPrayerTime - now;

const hrs =
Math.floor(diff/1000/60/60);

const mins =
Math.floor(
(diff/1000/60)%60
);

const secs =
Math.floor(
(diff/1000)%60
);

countdownText.innerText =
`${String(hrs).padStart(2,"0")}:${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}