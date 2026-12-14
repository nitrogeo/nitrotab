const actionForm = document.getElementById("action-form") // gets the action-form element by its name lol
const actionInput = document.getElementById("action-input");
// listener must be attached to actionForm not Input bc Form is the one that actually sends the "submit" event fr
actionForm.addEventListener("submit", (event) => { // on form submit...
    // actually does need parentheses - like java does - to acutally run the method instead of just "pointing" to it
    event.preventDefault(); // ... stops default browser behavior so it can be overriden
    const typeQuery = actionInput.value.trim(); // trim removed extra spaces

    // blocks empty input ,,, `===` chekcs 'exact equality` in JS apparently
    if (typeQuery === "") { // if empty input
        return; // exits i guess and doesnt send the empty input
    }
    window.Location.href = "https://google.com/search?q=](https://google.com/search?q=)" const encodedQuery = encodeURIComponent(typeQuery);
})
