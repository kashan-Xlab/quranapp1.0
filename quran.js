const surahList =
document.getElementById("surahList");

const searchInput =
document.getElementById("search");

const reader =
document.getElementById("reader");

const ayahContainer =
document.getElementById("ayahContainer");

const surahTitle =
document.getElementById("surahTitle");

const audioPlayer =
document.getElementById("audioPlayer");

let allSurahs = [];

loadSurahs();

async function loadSurahs(){

const response =
await fetch(
"https://api.alquran.cloud/v1/surah"
);

const data =
await response.json();

allSurahs = data.data;

renderSurahs(allSurahs);

}

function renderSurahs(list){

surahList.innerHTML = "";

list.forEach(surah=>{

const card =
document.createElement("div");

card.className="surah-card";

card.innerHTML=`

<div class="surah-number">
Surah ${surah.number}
</div>

<div class="surah-name">
${surah.name}
</div>

<div class="surah-english">
${surah.englishName}
</div>

<p>
${surah.numberOfAyahs} Ayahs
</p>

`;

card.onclick=()=>{

openSurah(surah.number);

};

surahList.appendChild(card);

});

}

searchInput.addEventListener("input",()=>{

const term =
searchInput.value.toLowerCase();

const filtered =
allSurahs.filter(s=>

s.englishName.toLowerCase()
.includes(term)

||

s.name.includes(term)

);

renderSurahs(filtered);

});

async function openSurah(number){

surahList.style.display="none";

searchInput.style.display="none";

reader.style.display="block";

ayahContainer.innerHTML =
"Loading...";

const arabic =
await fetch(
`https://api.alquran.cloud/v1/surah/${number}`
);

const translation =
await fetch(
`https://api.alquran.cloud/v1/surah/${number}/en.asad`
);

const arabicData =
await arabic.json();

const translationData =
await translation.json();

surahTitle.innerText =
arabicData.data.englishName;

audioPlayer.src =
`https://server8.mp3quran.net/afs/${String(number).padStart(3,"0")}.mp3`;

ayahContainer.innerHTML="";

arabicData.data.ayahs.forEach(
(ayah,index)=>{

const div =
document.createElement("div");

div.innerHTML=`

<div class="ayah">
${ayah.text}
</div>

<div class="translation">
${translationData.data.ayahs[index].text}
</div>

<button
class="listen-btn"
onclick="speakAyah(\`${translationData.data.ayahs[index].text}\`)">

🔊 Listen

</button>

<hr style="margin:25px 0;opacity:.2;">

`;

ayahContainer.appendChild(div);

});

}

function speakAyah(text){

speechSynthesis.cancel();

const speech =
new SpeechSynthesisUtterance(text);

speech.lang="en-US";

speech.rate=.9;

speech.pitch=1;

speechSynthesis.speak(speech);

}

function goBack(){

reader.style.display="none";

surahList.style.display="grid";

searchInput.style.display="block";

window.scrollTo({
top:0,
behavior:"smooth"
});

}