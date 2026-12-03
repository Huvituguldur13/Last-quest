
/* ==========================================
   1. SHORTCUT
========================================== */

const $ = id => document.getElementById(id);


/* ==========================================
   2. IMAGE LOCATION
========================================== */

const BASE = "./image/";

function imagePath(filename) {
    return BASE + encodeURIComponent(filename);
}


/* ==========================================
   3. CHARACTERS
========================================== */

const DOCTORS = [
    { name: "Misheel", img: "misheel.gif" },
    { name: "Enhjin", img: "enhjin.gif" },
    { name: "Huvia", img: "huvia.gif" },
    { name: "Hvslen", img: "hvslen.gif" },
    { name: "Zoloo", img: "zoloo.gif" },
    { name: "Tuuguu", img: "tuuguu.gif" },
    { name: "Mungundul", img: "mungundul.gif" },
    { name: "Doogii", img: "doogii.gif" },
    { name: "Muuluu", img: "muuluu.gif" }
];


/* ==========================================
   4. SCREEN CONTROL
========================================== */

const screens = [
    "boot-screen",
    "desktop-screen",
    "character-screen",
    "story-screen"
];

function show(id) {

    screens.forEach(screen => {

        $(screen).classList.toggle(
            "hidden",
            screen !== id
        );

    });

}


/* ==========================================
   5. LOAD DESKTOP IMAGES
========================================== */

document.querySelectorAll("[data-img]").forEach(img => {

    img.src = imagePath(img.dataset.img);

    img.onerror = function() {
        console.error("Image not found:", img.src);
    };

});


$("desktop-screen").style.backgroundImage =
    `url("${imagePath("image/windows-wallpaper.jpg")}")`;


/* ==========================================
   6. WINDOWS STARTUP
========================================== */

function startWindows() {

    setTimeout(function() {

        show("desktop-screen");

    }, 4000);

}

if (document.readyState === "complete") {
    startWindows();
} else {
    window.addEventListener("load", startWindows);
}


/* ==========================================
   7. CLOCK
========================================== */

function updateClock() {

    $("clock").textContent =
        new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

}

updateClock();

setInterval(updateClock, 30000);


/* ==========================================
   8. OPEN GAME
========================================== */

function openGame() {
    show("character-screen");
}

const gameIcon = $("gameIcon");

gameIcon.addEventListener("dblclick", openGame);

gameIcon.addEventListener("keydown", function(e) {

    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGame();
    }

});


/* ==========================================
   9. CHARACTER SELECTION
========================================== */

let player = null;

const characterList = $("characterList");

DOCTORS.forEach(function(doc) {

    const btn = document.createElement("button");

    btn.className = "character-option";

    const img = document.createElement("img");

    img.src = imagePath(doc.img);
    img.alt = doc.name;

    img.onerror = function() {
        console.error("Character image not found:", img.src);
    };

    const name = document.createElement("span");

    name.textContent = doc.name;

    btn.appendChild(img);
    btn.appendChild(name);

    btn.addEventListener("click", function() {

        document.querySelectorAll(".character-option")
            .forEach(function(b) {
                b.classList.remove("selected");
            });

        btn.classList.add("selected");

        player = doc;

        console.log("Selected character:", player.name);

        // Start the story after selecting a character
        startStorySequence();

    });

    characterList.appendChild(btn);

});


/* ==========================================
   10. WAIT FUNCTION
========================================== */

function wait(milliseconds) {

    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });

}


/* ==========================================
   11. CHANGE STORY SCENE
========================================== */

function changeScene(background, caption) {

    $("sceneBackground").src = imagePath(background);

    $("storyCaption").textContent = caption;

}


/* ==========================================
   12. STORY SEQUENCE
========================================== */

let storyStarted = false;

async function startStorySequence() {

    if (!player || storyStarted) return;

    storyStarted = true;

    show("story-screen");

    const scene = $("sceneBackground");
    const character = $("storyCharacter");
    const caption = $("storyCaption");
    const nextButton = $("storyNextButton");

    // Reset previous scene
    character.className = "";
    character.src = imagePath(player.img);
    character.style.display = "none";

    nextButton.classList.add("hidden");


    /* --------------------------------------
       SCENE 1: 2ND BUILDING
    -------------------------------------- */

    changeScene(
        "2r bair.jpeg",
        ""
    );

    await wait(3000);


    /* --------------------------------------
       SCENE 2: CLOSE TO THE DOOR
    -------------------------------------- */

    changeScene(
        "haalga.jpeg",
        "Бид 201-р өрөө рүү явлаа..."
    );

    await wait(3000);


    /* --------------------------------------
       SCENE 3: OUTSIDE ROOM 201
    -------------------------------------- */

    changeScene(
        "201.jpeg",
        "Тог тог..."
    );

    character.style.display = "block";

    character.className = "knocking-character";

    await wait(3000);


    /* --------------------------------------
       SCENE 4: ENTER THE ROOM
    -------------------------------------- */

    character.className = "entering-character";

    caption.textContent = "Хаалга нээгдлээ...";

    await wait(1200);

    changeScene(
        "uruu.jpeg",
        "Өрөөнд орлоо..."
    );

    character.className = "room-character";

    await wait(2000);


    /* --------------------------------------
       SCENE 5: READY FOR THE NEXT STORY
    -------------------------------------- */

    caption.textContent =
        player.name + " өрөөнд орж ирлээ!";

    nextButton.textContent = "Түүхийг эхлүүлэх →";

    nextButton.classList.remove("hidden");

    console.log("Scene sequence completed.");

}


/* ==========================================
   13. NEXT BUTTON
========================================== */

$("storyNextButton").addEventListener("click", function() {

    console.log("Next story will start here.");

    $("storyCaption").textContent =
        "Бидний түүх үргэлжилнэ...";

    // Next: Story dialogue and Level 1

});
