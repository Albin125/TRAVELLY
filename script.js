console.log("Globe library status:", typeof Globe);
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
// =================================
// TRAVELLY INTERACTIVE GLOBE
// =================================

function initializeTravelGlobe() {

    const globeElement = document.getElementById("globeViz");

    if (!globeElement) {
        console.error("Travelly: Globe container missing.");
        return;
    }

    if (typeof Globe === "undefined") {
        console.error("Travelly: Globe library not loaded.");
        return;
    }

    const counter = document.getElementById("placesCounter");
    const list = document.getElementById("visitedPlacesList");
    const addButton = document.getElementById("addPlaceBtn");

    if (!counter || !list || !addButton) {
        console.error("Travelly: Required globe elements missing.");
        return;
    }

    let visitedPlaces = JSON.parse(
        localStorage.getItem("travellyPlaces") || "[]"
    );
console.log("Globe element:", globeElement);
console.log("Width:", globeElement.getBoundingClientRect().width);
console.log("Height:", globeElement.getBoundingClientRect().height);
console.log("Library:", typeof Globe);
    const globe = Globe()(globeElement)
        .globeImageUrl(
            "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        )
        .backgroundColor("#142B38")
        .showAtmosphere(true)
        .atmosphereColor("#8AB8D0")
        .atmosphereAltitude(0.15)
        .pointsData(visitedPlaces)
        .pointLat(d => d.lat)
        .pointLng(d => d.lng)
        .pointColor(() => "#F2A477")
        .pointAltitude(0.035)
        .pointRadius(0.45)
        .pointLabel(d => d.name);

    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.5;
    globe.controls().enableZoom = true;

    function resizeGlobe() {
        globe.width(globeElement.clientWidth);
        globe.height(globeElement.clientHeight);
    }

    resizeGlobe();

    window.addEventListener("resize", resizeGlobe);

    function updatePlaces() {

        globe.pointsData(visitedPlaces);

        localStorage.setItem(
            "travellyPlaces",
            JSON.stringify(visitedPlaces)
        );

        counter.textContent = visitedPlaces.length + " PLACES";

        list.innerHTML = "";

        visitedPlaces.forEach((place, index) => {

            const item = document.createElement("div");
            item.className = "visited-place";

            const name = document.createElement("span");
            name.textContent = "📍 " + place.name;

            const remove = document.createElement("button");
            remove.className = "remove-place";
            remove.textContent = "Remove";

            remove.addEventListener("click", () => {
                visitedPlaces.splice(index, 1);
                updatePlaces();
            });

            item.appendChild(name);
            item.appendChild(remove);

            list.appendChild(item);

        });
    }

    addButton.addEventListener("click", function () {

        const name = document.getElementById("placeName").value.trim();
        const latValue = document.getElementById("placeLat").value;
        const lngValue = document.getElementById("placeLng").value;

        const lat = Number(latValue);
        const lng = Number(lngValue);

        if (
            !name ||
            latValue === "" ||
            lngValue === "" ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lng) ||
            lat < -90 || lat > 90 ||
            lng < -180 || lng > 180
        ) {
            alert("Please enter a valid destination and coordinates.");
            return;
        }

        visitedPlaces.push({ name, lat, lng });

        document.getElementById("placeName").value = "";
        document.getElementById("placeLat").value = "";
        document.getElementById("placeLng").value = "";

        updatePlaces();
    });

    updatePlaces();

    console.log("Travelly Globe successfully initialized!");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeTravelGlobe);
} else {
    initializeTravelGlobe();
}
console.log("TRAVELLY TEST");

console.log("Globe library:", typeof Globe);

console.log("Globe container:", document.getElementById("globeViz"));
