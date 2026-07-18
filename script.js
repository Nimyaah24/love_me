// Typing Effect
const text = "Do You Love Me? ❤️";
const typing = document.getElementById("typing");

let i = 0;

function typeText() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 70);
    }
}

typeText();


// Messages
const messages = [
    "Are you sure? 🥺",
    "Really sure? 😢",
    "Think again ❤️",
    "Please...? 🥹",
    "Don't break my heart 💔",
    "I'll be very sad 😭",
    "Last chance 😭❤️",
    "Pretty please 💖"
];

let index = 1;


// Floating Hearts
const hearts = document.querySelector(".hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = ["❤️","💜","💖","🤎","💗","🩶","🩵","💚","🖤","🧡","💛","🤍"];

    heart.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize = (20+Math.random()*25)+"px";

    heart.style.animationDuration = (6+Math.random()*6)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },12000);

}

setInterval(createHeart,400);


// Cursor Glow
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX+"px";
    glow.style.top = e.clientY+"px";

});



// NO Button
function noClick(){

    const noBtn = document.querySelector(".no-btn");
    const yesBtn = document.querySelector(".yes-btn");

    noBtn.innerHTML = messages[index];

    index = (index + 1) % messages.length;


    // Button move area (laptop friendly)
    const container = document.querySelector(".container");

    const rect = container.getBoundingClientRect();


    noBtn.style.position = "absolute";


    let x = rect.left + Math.random() * (rect.width - noBtn.offsetWidth);

    let y = rect.top + Math.random() * (rect.height - noBtn.offsetHeight);


    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";


    // // Yes button grow
    // const size = parseFloat(
    //     getComputedStyle(yesBtn).fontSize
    // );

    // yesBtn.style.fontSize = (size * 1.15) + "px";

}



