const leasonCategory = document.getElementById("lesson-category");
const displayLesson = document.getElementById("display-lesson");
const loading = document.getElementById("loading");
const modalSection=document.getElementById("modal")

const displayLoad = () => {
    loading.classList.remove("hidden");
}
const hideLoad = () => {
    loading.classList.add("hidden");
}
const getButton = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => displayButton(data.data))
        .catch(err => console.log(err, "from getButton function"));
}
getButton();

const displayButton = (allButtons) => {

    allButtons.forEach(button => {
        const createDiv = document.createElement("div");
        createDiv.innerHTML = `
                            <button onclick="getAllWordsWithLevel('${button.level_no}')"
                         class="py-2 level-btn px-4 rounded-lg font-bold text-blue-600 border-2 border-blue-600 flex gap-1">
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                             stroke="currentColor" class="size-6">
                             <path stroke-linecap="round" stroke-linejoin="round"
                                 d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                         </svg>
 
                         Lesson -${button.level_no}</button>
        `;
        leasonCategory.append(createDiv);
    });
    const collectButton = document.querySelectorAll(".level-btn");
    for (const btn of collectButton) {
        btn.addEventListener("click", (event) => {
            for (const buttonRemoveBg of collectButton) {
                buttonRemoveBg.classList.add("text-blue-600");
                buttonRemoveBg.classList.remove("bg-blue-600", "text-white")
            }
            event.target.classList.add("bg-blue-600", "text-white")
            event.target.classList.remove("text-blue-600");
        });
    }
}

const getAllWordsWithLevel = (levelNo) => {
    displayLoad()
    fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`)
        .then(res => res.json())
        .then(data => {
            displayWordsByLevel(data.data);
            hideLoad();
        })
        .catch(err => {
            console.log(err, "err from getAllwords"); 
            hideLoad();
        });
}

const displayWordsByLevel = (allwordsByLevel) => {
    displayLesson.innerHTML = "";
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
        displayLesson.append(notFound);
    }
    allwordsByLevel.forEach(levelWord => {
        const creatWordCard = document.createElement("div")
        creatWordCard.innerHTML = `
                         <div id=${levelWord.id} class="bg-white rounded-lg py-10 m-3 ">
                    <h3 class="my-3 font-extrabold text-center text-xl">${levelWord.word != null && levelWord.word != undefined?levelWord.word:"Not Found"}</h3>
                    <p class="text-gray-600 my-3 text-center">Meaning /Pronounciation</p>
                    <p class="text-gray-600 my-3 text-center text-xl font-bold ">${levelWord.meaning != null && levelWord.meaning != undefined?levelWord.meaning:"পাওয়া যায়নি"} /${levelWord.pronunciation != null && levelWord.pronunciation != undefined?levelWord.pronunciation:"পাওয়া যায়নি"}</p>
                    <div class="mx-3 flex justify-between my-3">
                        <button onclick="detailsCard(${levelWord.id})" class="bg-[#1A91FF10] p-2 rounded-lg"><i class="fa-solid text-2xl fa-circle-info"></i></button>
                        <button class="bg-[#1A91FF10] p-2 rounded-lg"><i class="fa-solid text-2xl fa-volume-high"></i></button>
                    </div>
                 </div>
        
        `
        displayLesson.append(creatWordCard)
    });
}
const detailsCard = (id) => {
    console.log(id);
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => displayDetailsCard(data.data))
        .catch(err => console.log(err, "err from single id data"));
}
const displayDetailsCard=(cardData)=>{
    const createModal=document.createElement("div")
    createModal.innerHTML=`
                    <div class="fixed inset-0 z-10 bg-black bg-opacity-40 flex justify-center items-center ">
                    <div class="py-8 px-4 bg-white rounded-xl max-w-md">
                        <h3 class="font-bold text-xl">${cardData.word != null && cardData.word != undefined?cardData.word:"Not Found"}( <i class="fa-solid fa-microphone-lines"></i> :${cardData.pronunciation != null && cardData.pronunciation != undefined?cardData.pronunciation:"Not Found"})</h3>
                        <h3 class="font-bold text-lg my-3">Meaning</h3>
                        <p class="my-3 font-semibold">${cardData.meaning != null && cardData.meaning != undefined?cardData.meaning:"Not Found"}</p>
                        <p class="my-3">${cardData.sentence != null && cardData.sentence != undefined?cardData.sentence:"Not Found"}</p>
                        <h3 class="font-bold text-lg my-3">সমার্থক শব্দ গুলো</h3>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[0] != null && cardData.synonyms[0] != undefined?cardData.synonyms[0]:"Not Found"}</button>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[1] != null && cardData.synonyms[1] != undefined?cardData.synonyms[1]:"Not Found"}</button>
                        <button class="bg-[#D7E4EF] border border-bordercolor px-4 py-2 rounded-lg">${cardData.synonyms[3] != null && cardData.synonyms[3] != undefined?cardData.synonyms[3]:"Not Found"}</button>
            
                        <div class=""><button class="bg-blue-600 font-bold text-white my-5 rounded-lg px-4 py-2" id="close-btn">Complete Learning</button></div>
                    </div>
                </div>
    `
                    modalSection.append(createModal)
                    const closeButton=document.getElementById("close-btn")
                    closeButton.addEventListener("click",event=>{
                        modalSection.innerHTML=""
                    })
}

