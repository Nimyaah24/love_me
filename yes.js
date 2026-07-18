// Initial Confetti
confetti({
    particleCount:300,
    spread:180,
    origin:{y:.6}
});

// Floating Hearts
const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

const emojis=["❤️","💜","💖","🤎","💗","🩶","🩵","💚","🖤","🧡","💛","🤍"];

heart.className="heart";

heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,350);

// Celebrate Button
function celebrate(){

confetti({
particleCount:500,
spread:360,
origin:{y:.6}
});

}


