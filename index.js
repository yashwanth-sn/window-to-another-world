const button = document.querySelector("#openDay");
const memoryText = document.querySelector(".memory-text");
const sky = document.querySelector(".sky");
const moon = document.querySelector(".moon");
const stars = document.querySelector(".stars");
const rain = document.querySelector(".rain");
const clouds = document.querySelector(".cloud");
const ground = document.querySelector(".ground");

const days = [
    {
        memory:"You remember this peaceful morning...",
        sky:"morning",
        button:"Watch the morning",
        weather:"clear"
    },

    {
        memory:"It was raining that day...",
        sky:"rain",
        button:"Watch the Rain",
        weather:"rain"
        
    },

    {
        memory:"The sky turned golden before you knew it.",
        sky:"sunset",
        button:"Watch the Sunset",
        weather:"clear"
    },

    {
        memory:"The evening slowly became quite",
        sky:"evening",
        button:"Watch the Evening",
        weather:"clear"
    },

    {
        memory:"Some memories are easier to see at night",
        sky:"night",
        button:"Look at the Night",
        weather:"stars"
    }
];

for(let i = 0; i < 30; i++){
    const star = document.createElement("span");
    star.classList.add("star");
    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*70 + "%";

    stars.appendChild(star);
}

for(let i = 0; i < 50; i++){
    const drop = document.createElement("span");
    drop.classList.add("raindrop");
    drop.style.left = Math.random()*100 + "%";
    drop.style.animationDelay = Math.random()*2 + "s";
    drop.style.animationDuration = (0.5 + Math.random()*1) + "s";

    rain.appendChild(drop);
}

function updateAtmosphere(day){

    moon.style.opacity = "0";
    stars.style.opacity = "0";
    rain.style.opacity = "0";

    if(day.sky === "night"){
        moon.style.opacity = "1";
        stars.style.opacity = "1";
    }

    else if(day.weather === "rain"){
        rain.style.opacity = "1";
    }
}


let currentDay = 0;


button.addEventListener("click", function(){

    const day = days[currentDay];

    
    memoryText.textContent = day.memory;

    button.textContent = day.button;

    if(day.sky === "morning"){
        sky.style.background = "linear-gradient(to bottom, #6fa8dc, #d9eaf7)";
        ground.style.background = "#648c50";
    }

    else if(day.sky === "rain"){
        sky.style.background = "linear-gradient(to bottom, #596b7a, #b5c0c8)";
        ground.style.background = "#395341";
    }

    else if(day.sky == "sunset"){
        sky.style.background = "linear-gradient(to bottom, #ff9966, #ffcc99)";
        ground.style.background = "#795344";
    }

    else if(day.sky == "evening"){
        sky.style.background = "linear-gradient(to bottom, #667eea, #764ba2)";
        ground.style.background = "#34364f";
    }

    else if(day.sky == "night"){
        sky.style.background = "linear-gradient(to bottom, #141e30, #243b55)";
        ground.style.background = "#172b28";
    }



    currentDay++;

    if(currentDay >= days.length){
        currentDay = 0;
    }
});
