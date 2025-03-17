const logInForm = document.getElementById("login-form");
const headerSection = document.getElementById("header-section");
const heroSection = document.getElementById("hero-section");
const learnBtn = document.getElementById("learn-btn");
const learnSecton = document.getElementById("learn-section");
const faqBtn = document.getElementById("faq-btn");
const faqSection = document.getElementById("faq-section");
const logOut = document.getElementById("logout-btn")
const username = document.getElementById("username");
const password = document.getElementById("password");
// larn button click event
learnBtn.addEventListener("click", (e) => {
    learnSecton.scrollIntoView({ behavior: "smooth" })
})
// faq btn click event 
faqBtn.addEventListener("click", (e) => {
    faqSection.scrollIntoView({ behavior: "smooth" })
})
// login click event 
logInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (typeof username.value === "string" && username.value.trim() !== "") {
        if (Number(password.value) === 123456) {
            Swal.fire({
                title: "Log In Sccessfully",
                text: `Congratulation  ${username.value} `,
                icon: "success",
            });
            [headerSection, faqSection, learnSecton].forEach(removeHide => removeHide.classList.remove("hidden"));
            heroSection.classList.add("hidden");
        }
        else {
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text: "Incorrect password, please try again.",
            });
        }
    } else {
        Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "inter a valid username, please try again.",
        });
    }
})
// logout event 
logOut.addEventListener("click", (event) => {
    Swal.fire({
        icon: "success",
        title: "Logout SuccessFully",
    });
    [headerSection, faqSection, learnSecton].forEach(removeHide => removeHide.classList.add("hidden"));
    heroSection.classList.remove("hidden");
})