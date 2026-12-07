
// STEP 1: Select the HTML elements

const countEl = document.querySelector("#order-count");

const addBtn = document.querySelector("#add-btn");

const serveBtn = document.querySelector("#serve-btn");

const closeBtn = document.querySelector("#close-btn");

const board = document.querySelector("#board");

// Declare the order count
let count = 0;


// STEP 2: New order - increase the count

addBtn.addEventListener("click", function() {

    count = count + 1;

    countEl.textContent = count;

    // STEP 4: Change color depending on count

    if (count >= 5) {
        countEl.style.color = "crimson";
    } else {
        countEl.style.color = "black";
    }

});


// STEP 3: Serve order - decrease the count

serveBtn.addEventListener("click", function() {

    if (count > 0) {
        count = count - 1;
    }

    countEl.textContent = count;

    // STEP 4: Change color depending on count

    if (count >= 5) {
        countEl.style.color = "crimson";
    } else {
        countEl.style.color = "black";
    }

});


// STEP 5: Close and reopen the kitchen

closeBtn.addEventListener("click", function() {

    board.classList.toggle("closed");

});


// STEP 6: Today's special - Fetch a random meal

const specialBtn = document.querySelector("#special-btn");

const specialName = document.querySelector("#special-name");

const specialImg = document.querySelector("#special-img");


specialBtn.addEventListener("click", async function() {

    // Request a random meal from TheMealDB API

    const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
    );

    // Convert the response into JSON

    const data = await response.json();

    // Get the first meal

    const meal = data.meals[0];

    // Display meal name

    specialName.textContent = meal.strMeal;

    // Display meal picture

    specialImg.src = meal.strMealThumb;

});
