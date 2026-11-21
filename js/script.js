
// =====================================
// CAMPUS LIFE SUPER APP
// =====================================

console.log("Welcome to University of Lynchburg Campus Life!");


// =====================================
// CAMPUS EVENTS CATEGORY FILTER
// =====================================

const eventFilter = document.getElementById("eventFilter");

if (eventFilter) {

    eventFilter.addEventListener("change", function () {

        const selectedCategory = eventFilter.value;

        const eventCards = document.querySelectorAll(".event-card");

        let visibleCount = 0;

        eventCards.forEach(function (card) {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                card.style.display = "";
                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        const message = document.getElementById("noEventsMessage");

        message.hidden = visibleCount !== 0;

    });

}


// =====================================
// INTERACTIVE CAMPUS MAP
// =====================================

const mapElement = document.getElementById("campusMap");

if (mapElement && typeof L !== "undefined") {

    // Create campus map
    const campusMap = L.map("campusMap").setView(
        [37.3995, -79.1905],
        16
    );

    // Add OpenStreetMap background
    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19
        }
    ).addTo(campusMap);


    // Campus locations
    // Coordinates are illustrative, not verified building positions.

    const campusLocations = {

        library: {
            name: "Knight-Capron Library",
            coordinates: [37.4002, -79.1920],
            category: "academic"
        },

        drysdale: {
            name: "Drysdale Student Center",
            coordinates: [37.3979, -79.1900],
            category: "student"
        },

        schewel: {
            name: "Schewel Hall",
            coordinates: [37.4000, -79.1940],
            category: "academic"
        },

        turner: {
            name: "Turner Gymnasium",
            coordinates: [37.3985, -79.1875],
            category: "athletics"
        },

        snidow: {
            name: "Snidow Chapel",
            coordinates: [37.3987, -79.1928],
            category: "student"
        },

        shellenberger: {
            name: "Shellenberger Field",
            coordinates: [37.3958, -79.1870],
            category: "athletics"
        },

        dining: {
            name: "Burton Dining Hall",
            coordinates: [37.3979, -79.1900],
            category: "dining"
        }

    };


    // Store map markers
    const mapMarkers = {};


    // Create markers
    Object.keys(campusLocations).forEach(function (key) {

        const location = campusLocations[key];

        const marker = L.marker(location.coordinates)
            .addTo(campusMap)
            .bindPopup("<strong>" + location.name + "</strong>");

        mapMarkers[key] = marker;

    });


    // =====================================
    // FIND ON MAP BUTTONS
    // =====================================

    document.querySelectorAll(".show-location").forEach(function (button) {

        button.addEventListener("click", function () {

            const locationKey = button.dataset.location;

            const location = campusLocations[locationKey];

            if (location) {

                campusMap.setView(location.coordinates, 18);

                mapMarkers[locationKey].openPopup();

                document.getElementById("interactive-map")
                    .scrollIntoView({ behavior: "smooth" });

            }

        });

    });


    // =====================================
    // CAMPUS LOCATION SEARCH AND FILTER
    // =====================================

    const locationSearch =
        document.getElementById("locationSearch");

    const locationFilter =
        document.getElementById("locationFilter");


    function filterLocations() {

        const searchText = locationSearch.value.toLowerCase();

        const selectedCategory = locationFilter.value;

        const cards = document.querySelectorAll(".campus-location");

        let visibleCount = 0;

        let firstMatchingLocation = null;


        cards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            const cardCategory = card.dataset.category;

            const matchesSearch = cardText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;


            if (matchesSearch && matchesCategory) {

                card.style.display = "";

                visibleCount++;

                // Save the first matching location
                if (!firstMatchingLocation) {

                    firstMatchingLocation =
                        card.querySelector(".show-location");

                }

            } else {

                card.style.display = "none";

            }

        });


        // Show message if no results
        document.getElementById("noLocationsMessage").hidden =
            visibleCount !== 0;


        // Move map to first matching location
        if (firstMatchingLocation) {

            const locationKey =
                firstMatchingLocation.dataset.location;

            const location = campusLocations[locationKey];

            if (location) {

                campusMap.setView(location.coordinates, 18);

                mapMarkers[locationKey].openPopup();

            }

        }

    }


    // Listen for search and filter changes
    locationSearch.addEventListener("input", filterLocations);

    locationFilter.addEventListener("change", filterLocations);


} else if (mapElement) {

    console.error(
        "Leaflet did not load. Check your internet connection or Leaflet script."
    );

}


// =====================================
// HELP & SUPPORT QUESTION FORM
// =====================================

const questionForm = document.getElementById("questionForm");

if (questionForm) {

    questionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value;

        const email = document.getElementById("studentEmail").value;

        const topic = document.getElementById("questionTopic").value;

        const question = document.getElementById("studentQuestion").value;

        const subject = encodeURIComponent("Campus Life Question: " + topic);

        const body = encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Topic: " + topic + "\n\n" +
            "Question:\n" + question
        );

        const emailLink =
            "mailto:solutionscenter@lynchburg.edu" +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = emailLink;

    });

}
