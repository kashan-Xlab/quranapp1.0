/* ======================================
   NOOR ISLAM - HADITH.JS
====================================== */

const API_KEY = "umh_f9d043a74fd1242e0d86c9133dbb69395adb0150";

const hadithList =
document.getElementById("hadithList");

const collectionSelect =
document.getElementById("collection");

const searchInput =
document.getElementById("search");

const pageNumber =
document.getElementById("pageNumber");

let currentPage = 1;
let currentCollection = "bukhari";

init();

function init(){

    loadHadiths();

    collectionSelect.addEventListener(
        "change",
        () => {

            currentCollection =
            collectionSelect.value;

            currentPage = 1;

            loadHadiths();

        }
    );

    searchInput.addEventListener(
        "input",
        debounce(() => {

            const query =
            searchInput.value.trim();

            if(query.length > 2){

                searchHadiths(query);

            }else{

                loadHadiths();

            }

        },500)
    );

}

async function loadHadiths(){

    showLoading();

    try{

        const response =
        await fetch(

            `https://ummahapi.com/api/hadith/${currentCollection}?page=${currentPage}&limit=20`,

            {
                headers:{
                    "X-API-Key":API_KEY
                }
            }

        );

        if(!response.ok){

            throw new Error(
            "Failed to fetch hadiths"
            );

        }

        const data =
        await response.json();

        console.log(data);

        const hadiths =
        data.data ||
        data.hadiths ||
        [];

        renderHadiths(hadiths);

        if(pageNumber){

            pageNumber.textContent =
            `Page ${currentPage}`;

        }

    }catch(error){

        console.error(error);

        showError(
        "Failed To Load Hadiths"
        );

    }

}

async function searchHadiths(query){

    showLoading();

    try{

        const response =
        await fetch(

        `https://ummahapi.com/api/hadith/search?q=${encodeURIComponent(query)}&collection=${currentCollection}`,

        {
            headers:{
                "X-API-Key":API_KEY
            }
        }

        );

        const data =
        await response.json();

        const hadiths =
        data.data ||
        data.results ||
        [];

        renderHadiths(hadiths);

    }catch(error){

        console.error(error);

        showError(
        "No Results Found"
        );

    }

}

function renderHadiths(hadiths){

    hadithList.innerHTML = "";

    if(!hadiths.length){

        showError(
        "No Hadith Found"
        );

        return;

    }

    hadiths.forEach(hadith => {

        const english =

        hadith.english ||
        hadith.hadith_english ||
        hadith.text ||
        "No text available";

        const arabic =

        hadith.arabic ||
        hadith.hadith_arabic ||
        "";

        const number =

        hadith.number ||
        hadith.hadithNumber ||
        hadith.id ||
        "N/A";

        const card =
        document.createElement("div");

        card.className =
        "hadith-card";

        card.innerHTML = `

        <h3>
        Hadith #${number}
        </h3>

        ${arabic ? `
        <div
        style="
        font-size:30px;
        line-height:2;
        text-align:right;
        margin-bottom:20px;
        ">
        ${arabic}
        </div>
        ` : ""}

        <p
        style="
        line-height:1.9;
        font-size:18px;
        ">
        ${english}
        </p>

        <br>

        <button
        class="action-btn"
        onclick='speakHadith(${JSON.stringify(english)})'>
        🔊 Listen
        </button>

        <button
        class="action-btn"
        onclick='copyHadith(${JSON.stringify(english)})'>
        📋 Copy
        </button>

        <button
        class="action-btn"
        onclick='bookmarkHadith(${JSON.stringify(english)})'>
        ⭐ Bookmark
        </button>

        `;

        hadithList.appendChild(card);

    });

}

function nextPage(){

    currentPage++;

    loadHadiths();

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

function previousPage(){

    if(currentPage > 1){

        currentPage--;

        loadHadiths();

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }

}

function speakHadith(text){

    speechSynthesis.cancel();

    const speech =
    new SpeechSynthesisUtterance(text);

    speech.lang =
    "en-US";

    speech.rate =
    0.9;

    speech.pitch =
    1;

    speechSynthesis.speak(speech);

}

function copyHadith(text){

    navigator.clipboard
    .writeText(text);

    alert(
    "Hadith copied!"
    );

}

function bookmarkHadith(text){

    const bookmarks =

    JSON.parse(
    localStorage.getItem(
    "noorIslamBookmarks"
    ) || "[]"
    );

    bookmarks.push(text);

    localStorage.setItem(

    "noorIslamBookmarks",

    JSON.stringify(bookmarks)

    );

    alert(
    "Bookmarked!"
    );

}

function showLoading(){

    hadithList.innerHTML =

    `
    <div class="hadith-card">
        <h2>Loading Hadiths...</h2>
    </div>
    `;

}

function showError(message){

    hadithList.innerHTML =

    `
    <div class="hadith-card">
        <h2>${message}</h2>
    </div>
    `;

}

function debounce(fn,delay){

    let timeout;

    return (...args)=>{

        clearTimeout(timeout);

        timeout = setTimeout(
        ()=>fn(...args),
        delay
        );

    };

}