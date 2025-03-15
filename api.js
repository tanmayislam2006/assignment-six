const leasonCategory = document.getElementById("lesson-category")
const displayLesson = document.getElementById("display-lesson");




const getButton = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => displayButton(data.data))
        .catch(err => console.log(err, "from getButton function"))
}
getButton();

const displayButton = (allButons) => {
    allButons.forEach(button => {
        const createButton = document.createElement("button")
        createButton.classList.add("py-2", "px-4", "rounded-lg", "font-bold", "text-blue-600", "border-2", "border-blue-600", "flex", "gap-1");
        createButton.id = `${button.id}`
        createButton.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                        </svg>

                        Lesson -${button.level_no}</button>
    `
        leasonCategory.append(createButton)
        createButton.addEventListener("click", (event) => {
            event.target.classList.add("bg-blue-600", "text-white");
            event.target.classList.remove("text-blue-600")
            console.log(button.level_no);
            getAllWordsWithLevel(button.level_no)
        })
    });
}
const getAllWordsWithLevel = (levelNo) => {
    fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`)
        .then(res => res.json())
        .then(data => displayWordsByLevel(data.data))
        .catch(err => console.log(err, "err from getAllwords"))
}
const displayWordsByLevel = (allwordsByLevel) => {
    displayLesson.innerHTML = ""
    if (allwordsByLevel.length == 0) {
        const notFound = document.createElement("div");
        notFound.classList.add("mx-2", "col-span-3", "flex", "flex-col", "items-center", "gap-3", "rounded-lg", "bg-gray-200", "my-4")
        notFound.innerHTML = `
                            <div class="my-3"><img src="./assets/alert-error.png" alt=""></div>
                    <div class="">
                        <p class="text-gray-600 my-2 text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                        <p class="text-xl font-bold my-3 text-center">নেক্সট Lesson এ যান।</p>
                    </div>
        `
        displayLesson.append(notFound)
    }
}
