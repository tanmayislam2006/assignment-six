// all element for api data
const leasonCategory = document.getElementById("lesson-category");
const displayLesson = document.getElementById("display-lesson");
const loading = document.getElementById("loading");
const modalSection = document.getElementById("modal")
// loading in display 
const displayLoad = () => {
    loading.classList.remove("hidden");
}
// hide loading
const hideLoad = () => {
    loading.classList.add("hidden");
}
// get data for lesson button 
const getButton = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => displayButton(data.data))
        .catch(err => console.log(err, "from getButton function"));
}
// call getbutin function 
getButton();
// display button on page daynamicaly
const displayButton = (allButtons) => {
    leasonCategory.innerHTML = ""
    allButtons.forEach(button => {
        const createDiv = document.createElement("div");
        createDiv.innerHTML = `
                            <button onclick="getAllWordsWithLevel('${button.level_no}')"
                         class=" hover:bg-blue-600 hover:text-white py-2 level-btn px-4 rounded-lg font-bold text-blue-600 border-2 border-blue-600 flex items-center gap-1">
                         <i class="fa-solid fa-book-open"></i>
                         Lesson -${button.level_no}</button>
        `;
        leasonCategory.append(createDiv);
    });
    // use like active class in button
    const collectButton = document.querySelectorAll(".level-btn");
    for (const btn of collectButton) {
        btn.addEventListener("click", (event) => {
            displayLoad()
            for (const buttonRemoveBg of collectButton) {
                buttonRemoveBg.classList.add("text-blue-600");
                buttonRemoveBg.classList.remove("bg-blue-600", "text-white")
            }
            event.target.classList.add("bg-blue-600", "text-white")
            event.target.classList.remove("text-blue-600");
            const buttonValue = event.target.innerText;
            console.log(buttonValue);
           
        });
    }
}
// load data for leasson wiith level and this function call onclick in line 29
const getAllWordsWithLevel = (levelNo) => {
    fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`)
        .then(res => res.json())
        .then(data => {
            displayWordsByLevel(data.data);
            hideLoad()
        })
        .catch(err => {
            console.log(err, "err from getAllwords");
            hideLoad()
        });
}
// display all words by level
const displayWordsByLevel = (allwordsByLevel) => {
    displayLesson.innerHTML = "";
    // if no data found throw the error message
    if (allwordsByLevel.length == 0) {
        const notFound = document.createElement("div");
        notFound.classList.add("mx-2", "col-span-3", "flex", "flex-col", "items-center", "gap-3", "rounded-lg", "my-4");
        notFound.innerHTML = `
                            <div class="my-3"><img src="./assets/alert-error.png" alt=""></div>
                    <div class="">
                            <p class="text-gray-600 my-2 text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                        <p class="text-xl font-bold my-3 text-center">নেক্সট Lesson এ যান।</p>
                    </div>
        `;
        displayLesson.append(notFound)
    }
    // if data found then display the data
    allwordsByLevel.forEach(levelWord => {
        const creatWordCard = document.createElement("div")
        creatWordCard.innerHTML = `
                         <div id=${levelWord.id} class="bg-white rounded-lg py-10 m-3 px-5 ">
                    <h3 class="my-3 font-extrabold text-center text-xl">${levelWord.word != null && levelWord.word != undefined ? levelWord.word : "শব্দ নেই"}</h3>
                    <p class="text-gray-600 my-3 text-center">Meaning /Pronounciation</p>
                    <p class="font-bangla text-gray-600 my-3 text-center text-xl font-bold ">${levelWord.meaning != null && levelWord.meaning != undefined ? levelWord.meaning : "অর্থ নেই"} /${levelWord.pronunciation != null && levelWord.pronunciation != undefined ? levelWord.pronunciation : "উচ্চারণ নেই"}</p>
                    <div class="mx-3 flex justify-between my-3">
                        <button onclick="detailsCard('${levelWord.id}')" class="bg-[#1A91FF10] p-2 rounded-lg"><i class="fa-solid text-2xl fa-circle-info"></i></button>
                        <button onclick="sound('${levelWord.word}')" class="bg-[#1A91FF10] p-2 rounded-lg"><i class="fa-solid text-2xl fa-volume-high"></i></button>
                    </div>
                 </div>
        
        `
        displayLesson.append(creatWordCard)
    });
}
// get single id data for deatils card and function call onclick in line 89
const detailsCard = (id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => {console.log(data.data.synonyms);
            displayDetailsCard(data.data)})
        .catch(err => console.log(err, "err from single id data"));
}
// display details card in a modal
const displayDetailsCard = (cardData) => {
    console.log(cardData.synonyms);
    const createModal = document.createElement("div")
    createModal.innerHTML = `
                    <div class="fixed inset-0 z-50 bg-black bg-opacity-40 flex justify-center items-center ">
                    <div class="py-8 px-4 bg-white rounded-xl ">
                        <h3 class="font-bold text-xl">${cardData.word != null && cardData.word != undefined ? cardData.word : "Not Found"}( <i class="fa-solid fa-microphone-lines"></i> :${cardData.pronunciation != null && cardData.pronunciation != undefined ? cardData.pronunciation : "Not Found"})</h3>
                        <h3 class="font-bold text-xl my-3">Meaning</h3>
                        <p class="font-bangla my-3 text-xl font-semibold">${cardData.meaning != null && cardData.meaning != undefined ? cardData.meaning : "অর্থ নেই"}</p>
                        <p class="my-3">${cardData.sentence != null && cardData.sentence != undefined ? cardData.sentence : "Not Found"}</p>
                        <h3 class="font-bangla font-bold text-xl my-3">সমার্থক শব্দ গুলো</h3>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[0] != null && cardData.synonyms[0] != undefined ? cardData.synonyms[0] : "Not Found"}</button>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[1] != null && cardData.synonyms[1] != undefined ? cardData.synonyms[1] : "Not Found"}</button>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[2] != null && cardData.synonyms[2] != undefined ? cardData.synonyms[2] : "Not Found"}</button>
            
                        <div class=""><button class="bg-blue-600 font-bold text-white my-5 rounded-lg px-4 py-2" id="close-btn">Complete Learning</button></div>
                    </div>
                </div>
    `
    modalSection.append(createModal)
    // handle close button to remove modal 
    const closeButton = document.getElementById("close-btn")
    closeButton.addEventListener("click", event => {
        modalSection.innerHTML = ""
    })
}
// sound function for pronounciation
function sound(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-EN'; // Japanese
    window.speechSynthesis.speak(utterance);
  }
