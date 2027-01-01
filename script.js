const sidebar = document.getElementById("sidebar");

const dashboardPage = document.getElementById("dashboardPage");
const developmentPage = document.getElementById("developmentPage");

const developmentTitle = document.getElementById("developmentTitle");

const menuToggle = document.getElementById("menuToggle");


// SIDEBAR MOBILE MENU

menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    sidebar.classList.toggle("open");
});

document.addEventListener("click", (event) => {

    if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        sidebar.classList.remove("open");
    }

});


// NAVIGATION

const navigationButtons = document.querySelectorAll(".nav-item");

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.page;

        navigationButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        if (page === "Home") {
            goHome();
        } else {
            openDevelopmentPage(page);
        }

        sidebar.classList.remove("open");

    });

});


// OPEN DEVELOPMENT PAGE

function openDevelopmentPage(pageName) {

    dashboardPage.style.display = "none";

    developmentPage.classList.remove("hidden");

    developmentTitle.textContent = pageName;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// BACK TO DASHBOARD

function goHome() {

    dashboardPage.style.display = "block";

    developmentPage.classList.add("hidden");

    navigationButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.page === "Home") {
            button.classList.add("active");
        }
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// TOAST MESSAGE

function showMessage(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}


// CURRENT DATE

const dateElement = document.getElementById("currentDate");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
}).toUpperCase();
