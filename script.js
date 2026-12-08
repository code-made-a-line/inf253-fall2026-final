// random character generator

const characters = [
    {
        name: "Crumbs Sugar Cookie",
        image: "images/crumbs-sugar-cookie.png"
    },
    {
        name: "Dot Starlight",
        image: "images/dot-starlight.webp"
    },
    {
        name: "Jewel Sparkles",
        image: "images/jewel-sparkles.webp"
    },
    {
        name: "Pillow Featherbed",
        image: "images/pillow-featherbed.png"
    },
    {
        name: "Spot Splatter Splash",
        image: "images/spot-splatter-splash.webp"
    },
    {
        name: "Bea Spells-a-Lot",
        image: "images/bea-spells-a-lot.png"
    },
    {
        name: "Mittens Fluff 'n' Stuff",
        image: "images/mittens-fluff-n-stuff.png"
    },
    {
        name: "Peanut Big Top",
        image: "images/peanut-big-top.png"
    }
];

const button = document.getElementById("randomizer-button");
const characterName = document.getElementById("random-character-name");
const characterImage = document.getElementById("random-character");

button.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * characters.length);
    const selectedCharacter = characters[randomIndex];

    characterName.textContent = selectedCharacter.name;
    characterImage.src = selectedCharacter.image;
    characterImage.alt = selectedCharacter.name;
});