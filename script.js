// actionInput.value = "";
// again, "leaving autocomplete on so u can draft stuff like i do lol" like i said -->


const actionForm = document.getElementById("action-form") // gets the action-form element by its name lol
const actionInput = document.getElementById("action-input");
// needed for the click-anywhere-to-focus-textbox thing
const actionBar = document.getElementById("action-bar");

// listener must be attached to actionForm not Input bc Form is the one that actually sends the "submit" event fr
actionForm.addEventListener("submit", (event) => { // on form submit...
    // actually does need parentheses - like java does - to acutally run the method instead of just "pointing" to it
    event.preventDefault(); // ... stops default browser behavior so it can be overriden
    const typeQuery = actionInput.value.trim(); // trim removed extra spaces

    // blocks empty input ,,, `===` chekcs 'exact equality` in JS apparently
    if (typeQuery === "") { // if empty input
        return; // exits i guess and doesnt send the empty input
    }
    // variable to store the "typed query" + encode as the+quick+brown+fox ig
    const encodedQuery = encodeURIComponent(typeQuery);

    // real redirect to google/search engine
    // OMG should STILL WORK ON LOCALHOST BC CHECKS FOR BROWSER `search` PERM!?!
    if (typeof browser !== "undefined" && browser.search) { // if extension is running in a browser and not localhost or smth and has search perm...
        browser.search.query({text: typeQuery});
    }
    // DEFAULTS to google if on localhost or smth!!!!
    else {
        window.location.href = "https://google.com/search?q=" + encodedQuery;
    }
})




// OK REAL auto-assembly-line-RENDERING OF SHORTCUT FAVICONS FROM JS ARRAY!!!
const shortcuts = [
    {name: "youtube", url: "https://www.youtube.com/feed/you", icon: "https://www.google.com/s2/favicons?sz=64&domain=youtube.com"},
    {name: "craft", url: "https://docs.craft.do", icon: "https://www.google.com/s2/favicons?sz=64&domain=craft.do"},
    {name: "chatgpt", url: "https://chatgpt.com", icon: "https://icon.horse/icon/chatgpt.com"},
    {name: "figma", url: "https://figma.com", icon: "https://www.google.com/s2/favicons?sz=64&domain=figma.com"},
];



// get grid from html
const gridContainer = document.getElementById("shortcuts");

// LOOP OVER THE ARRAY! and add items idk
shortcuts.forEach((shortcut) => {
    // make new "a"=link elemnet in the html? that can be addressed by the "cut" variable name
    const sitecut = document.createElement("a")
    
    // gets url property from each
    sitecut.href = shortcut.url;
    sitecut.className = "??? site-tile"

    // sets more html man idk ,,, yea it puts the html directly into the element
    // this for the favicon box btw
    //sitecut.innerHTML = `
    //    <div class="tile-box">
    //        <img src="${shortcut.icon}" alt="${shortcut.name}" />
    //    </div>
    //    <span>${shortcut.name}</span>
    //`;

    // firefox doesnt like html injection so here
    const box = document.createElement("div");
    box.className = "tile-box";

    const icon = document.createElement("img");
    icon.src = shortcut.icon;
    icon.alt = shortcut.name;

    const label = document.createElement("span");
    label.textContent = shortcut.name;

    box.appendChild(icon);
    sitecut.append(box, label);

    

    // send "assembled element" from "assembly line" to html
    gridContainer.appendChild(sitecut);
})


// no "event" necessary bc "preventDefault" isnt being called to stop defualt behavior
actionBar.addEventListener("click", () => {
    // focuses actionInput!
    actionInput.focus();
})