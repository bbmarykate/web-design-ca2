/* FILTERS */
console.log("timetable.js is working");

// get the dropdown using its id 
const classFilter = document.querySelector("#class-filter");

// get all cards, using their class 
const cards = document.querySelectorAll(".card");

// 
classFilter.addEventListener("change", function () {

    // check what was chosen (the option's value)
    const chosen = classFilter.value;

    // go through cards one at a time
    cards.forEach(function (card) {

        // show the card if they chose "all" or if the label matches
        if (chosen === "all" || card.dataset.classType === chosen) {
            card.classList.remove("d-none"); // show
        } else {
            card.classList.add("d-none"); // hide
        }
    });
});