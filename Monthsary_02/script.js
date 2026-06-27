/* ==========================================================
   ANNIVERSARY WEBSITE
   Created for Adeline ❤️
   By Arjay
========================================================== */

"use strict";

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const loader = document.getElementById("loader");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const openHeartBtn = document.getElementById("openHeart");

const cursor = document.querySelector(".cursor");
const cursorOutline = document.querySelector(".cursor2");
const mouseLight = document.querySelector(".mouse-light");

const progressBar = document.getElementById("progressBar");

const backTop = document.getElementById("backTop");

const giftBox = document.getElementById("giftBox");

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

const years = document.getElementById("years");
const months = document.getElementById("months");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const fireworksBtn = document.getElementById("fireworksBtn");
const secretMessage = document.querySelector(".secret-message");
/* ==========================================================
   VARIABLES
========================================================== */

let musicPlaying = false;

/*
April 28, 2022
Month is zero-based.
April = 3
*/

const anniversaryDate = new Date(2022, 3, 28, 0, 0, 0);

/* ==========================================================
   HELPER FUNCTIONS
========================================================== */

function qs(selector){

    return document.querySelector(selector);

}

function qsa(selector){

    return document.querySelectorAll(selector);

}

function random(min,max){

    return Math.random() * (max-min) + min;

}

/* ==========================================================
   LOADER
========================================================== */

window.addEventListener("load",()=>{

    document.body.style.overflow = "hidden";

    setTimeout(()=>{

        loader.style.transition = "1.2s";

        loader.style.opacity = "0";

        setTimeout(()=>{

            loader.remove();

            document.body.style.overflow = "auto";

        },1200);

    },2800);

});

/* ==========================================================
   MUSIC
========================================================== */

function playMusic(){

    music.play();

    musicPlaying = true;

    musicBtn.textContent = "🔊";

}

function pauseMusic(){

    music.pause();

    musicPlaying = false;

    musicBtn.textContent = "🎵";

}

musicBtn.addEventListener("click",()=>{

    if(musicPlaying){

        pauseMusic();

    }

    else{

        playMusic();

    }

});

/* ==========================================================
   OPEN HEART
========================================================== */

openHeartBtn.addEventListener("click",()=>{

    playMusic();

    document.querySelector("#story").scrollIntoView({

        behavior:"smooth"

    });

});

/* ==========================================================
   CUSTOM CURSOR
========================================================== */

document.addEventListener("mousemove",(e)=>{

    const x = e.clientX;
    const y = e.clientY;

    cursor.style.left = x + "px";
    cursor.style.top = y + "px";

    cursorOutline.style.left = x + "px";
    cursorOutline.style.top = y + "px";

    mouseLight.style.left = x + "px";
    mouseLight.style.top = y + "px";

});

/* ==========================================================
   BUTTON HOVER EFFECT
========================================================== */

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        cursorOutline.style.width = "70px";
        cursorOutline.style.height = "70px";

    });

    button.addEventListener("mouseleave",()=>{

        cursorOutline.style.width = "45px";
        cursorOutline.style.height = "45px";

    });

});


/* ==========================================================
   LIVE ANNIVERSARY COUNTER
========================================================== */

function updateAnniversaryCounter() {

    const now = new Date();

    let yearsPassed = now.getFullYear() - anniversaryDate.getFullYear();
    let monthsPassed = now.getMonth() - anniversaryDate.getMonth();

    if (monthsPassed < 0) {
        yearsPassed--;
        monthsPassed += 12;
    }

    let tempDate = new Date(anniversaryDate);

    tempDate.setFullYear(
        anniversaryDate.getFullYear() + yearsPassed
    );

    tempDate.setMonth(
        anniversaryDate.getMonth() + monthsPassed
    );

    if (tempDate > now) {

        monthsPassed--;

        if (monthsPassed < 0) {

            yearsPassed--;
            monthsPassed = 11;

        }

        tempDate = new Date(anniversaryDate);

        tempDate.setFullYear(
            anniversaryDate.getFullYear() + yearsPassed
        );

        tempDate.setMonth(
            anniversaryDate.getMonth() + monthsPassed);

    }

    const diff = now - tempDate;

    const totalSeconds = Math.floor(diff / 1000);

    const totalMinutes = Math.floor(totalSeconds / 60);

    const totalHours = Math.floor(totalMinutes / 60);

    const remainingDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    years.textContent = yearsPassed;

    months.textContent = monthsPassed;

    days.textContent = remainingDays;

    hours.textContent = totalHours % 24;

    minutes.textContent = totalMinutes % 60;

    seconds.textContent = totalSeconds % 60;

}

updateAnniversaryCounter();

setInterval(updateAnniversaryCounter,1000);

/* ==========================================================
   SCROLL PROGRESS BAR
========================================================== */

window.addEventListener("scroll",()=>{

    const scrollTop = document.documentElement.scrollTop;

    const pageHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

});

/* ==========================================================
   BACK TO TOP
========================================================== */

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        backTop.classList.add("show");

    }

    else{

        backTop.classList.remove("show");

    }

});

backTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealElements = document.querySelectorAll(

    "section,.quote-card,.reason-card,.timeline-item,.gallery-grid img"

);

const revealObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:.2

}

);

revealElements.forEach(element=>{

element.classList.add("reveal");

revealObserver.observe(element);

});

/* ==========================================================
   LIGHTBOX
========================================================== */

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=image.src;

document.body.style.overflow="hidden";

});

});

closeLightbox.addEventListener("click",()=>{

lightbox.style.display="none";

document.body.style.overflow="auto";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

document.body.style.overflow="auto";

}

});

/* ==========================================================
   KEYBOARD SHORTCUT

   ESC closes the gallery
========================================================== */

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

lightbox.style.display="none";

document.body.style.overflow="auto";

}

});

/* ==========================================================
   IMAGE HOVER PARALLAX
========================================================== */

galleryImages.forEach(image=>{

image.addEventListener("mousemove",(e)=>{

const rect=image.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x/rect.width-.5)*10;

const rotateX=(y/rect.height-.5)*-10;

image.style.transform=

`perspective(900px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 scale(1.05)`;

});

image.addEventListener("mouseleave",()=>{

image.style.transform="";

});

});

/* ==========================================================
   TYPEWRITER EFFECT
========================================================== */

const typingElement = document.querySelector(".typing-text");

const originalText = typingElement.textContent.trim();

typingElement.textContent = "";

let currentIndex = 0;

function typeWriter(){

    if(currentIndex < originalText.length){

        typingElement.textContent += originalText.charAt(currentIndex);

        currentIndex++;

        setTimeout(typeWriter,25);

    }

}

const typingObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            typeWriter();

            typingObserver.disconnect();

        }

    });

},{threshold:.5});

typingObserver.observe(typingElement);

/* ==========================================================
   GIFT ANIMATION
========================================================== */

giftBox.addEventListener("click",()=>{

    giftBox.style.pointerEvents = "none";

    giftBox.animate([

        {
            transform:"scale(1) rotate(0deg)"
        },

        {
            transform:"scale(1.3) rotate(15deg)"
        },

        {
            transform:"scale(0) rotate(720deg)"
        }

    ],{

        duration:1200,

        easing:"ease-in-out",

        fill:"forwards"

    });

    createHeartExplosion();

    setTimeout(()=>{

        showLoveMessage();

    },1000);

});

/* ==========================================================
   LOVE MESSAGE MODAL
========================================================== */

function showLoveMessage(){

    const modal = document.createElement("div");

    modal.className = "secret-message";

    modal.style.display = "flex";

    modal.innerHTML = `

    <div class="secret-card">

        <h2>❤️ For Adeline ❤️</h2>

        <p>

        Happy 4 Years and 2 Months.

        Thank you for always staying beside me.

        Thank you for loving me.

        Thank you for choosing me every single day.

        No matter where life takes us...

        I will always choose you.

        I love you forever. ❤️

        </p>

        <br>

        <button id="closeLoveMessage">

            Continue ❤️

        </button>

    </div>

    `;

    document.body.appendChild(modal);

    document
    .getElementById("closeLoveMessage")
    .addEventListener("click",()=>{

        modal.remove();

    });

}

/* ==========================================================
   HEART EXPLOSION
========================================================== */

function createHeartExplosion(){

    for(let i=0;i<80;i++){

        const heart = document.createElement("span");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=window.innerWidth/2+"px";

        heart.style.top=window.innerHeight/2+"px";

        heart.style.pointerEvents="none";

        heart.style.zIndex="99999";

        heart.style.fontSize=random(12,28)+"px";

        document.body.appendChild(heart);

        const x=random(-500,500);

        const y=random(-500,500);

        heart.animate([

        {

        transform:"translate(0,0) scale(1)",

        opacity:1

        },

        {

        transform:`translate(${x}px,${y}px) scale(0)`,

        opacity:0

        }

        ],{

        duration:2200,

        easing:"ease-out"

        });

        setTimeout(()=>{

        heart.remove();

        },2200);

    }

}

/* ==========================================================
   HEARTS ON CLICK
========================================================== */

document.addEventListener("click",(e)=>{

    for(let i=0;i<8;i++){

        const heart=document.createElement("div");

        heart.innerHTML="💖";

        heart.style.position="fixed";

        heart.style.left=e.clientX+"px";

        heart.style.top=e.clientY+"px";

        heart.style.pointerEvents="none";

        heart.style.fontSize=random(14,28)+"px";

        heart.style.zIndex="99999";

        document.body.appendChild(heart);

        const x=random(-120,120);

        const y=random(-180,-60);

        heart.animate([

        {

        transform:"translate(0,0)",

        opacity:1

        },

        {

        transform:`translate(${x}px,${y}px)`,

        opacity:0

        }

        ],{

        duration:1200,

        easing:"ease-out"

        });

        setTimeout(()=>{

        heart.remove();

        },1200);

    }

});

/* ==========================================================
   RANDOM SHOOTING STAR
========================================================== */

function randomStar(){

    const star=document.createElement("div");

    star.style.position="fixed";

    star.style.width="180px";

    star.style.height="2px";

    star.style.background="linear-gradient(90deg,#fff,transparent)";

    star.style.left="-200px";

    star.style.top=random(0,window.innerHeight/2)+"px";

    star.style.transform="rotate(-25deg)";

    star.style.pointerEvents="none";

    star.style.zIndex="999";

    document.body.appendChild(star);

    star.animate([

    {

    transform:"translate(0,0) rotate(-25deg)",

    opacity:1

    },

    {

    transform:"translate(1800px,700px) rotate(-25deg)",

    opacity:0

    }

    ],{

    duration:1800,

    easing:"linear"

    });

    setTimeout(()=>{

        star.remove();

    },1800);

}

setInterval(randomStar,7000);



/* ==========================================================
   FIREWORKS ENGINE
========================================================== */

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

const particles = [];

class FireworkParticle{

    constructor(x,y,color){

        this.x = x;
        this.y = y;

        this.radius = random(2,4);

        this.speedX = random(-6,6);
        this.speedY = random(-6,6);

        this.life = 100;

        this.color = color;

    }

    update(){

        this.x += this.speedX;
        this.y += this.speedY;

        this.speedY += .05;

        this.life--;

    }

    draw(){

        ctx.save();

        ctx.globalAlpha = this.life / 100;

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.restore();

    }

}

function launchFireworks(){

    const x = random(150,canvas.width-150);

    const y = random(100,canvas.height/2);

    const colors = [

        "#ff4fa0",
        "#ffea00",
        "#8cfffb",
        "#ffffff",
        "#9d7dff"

    ];

    const color = colors[Math.floor(random(0,colors.length))];

    for(let i=0;i<120;i++){

        particles.push(

            new FireworkParticle(x,y,color)

        );

    }

}

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let i=particles.length-1;i>=0;i--){

        particles[i].update();

        particles[i].draw();

        if(particles[i].life<=0){

            particles.splice(i,1);

        }

    }

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

/* ==========================================================
   FIREWORK BUTTON
========================================================== */

fireworksBtn.addEventListener("click",()=>{

    launchFireworks();

    setTimeout(launchFireworks,250);

    setTimeout(launchFireworks,500);

    setTimeout(launchFireworks,750);

    setTimeout(launchFireworks,1000);

});

/* ==========================================================
   CONFETTI
========================================================== */

function createConfetti(){

    for(let i=0;i<200;i++){

        const confetti = document.createElement("div");

        confetti.style.position="fixed";

        confetti.style.width="8px";
        confetti.style.height="14px";

        confetti.style.left=random(0,window.innerWidth)+"px";

        confetti.style.top="-20px";

        confetti.style.background=

        `hsl(${random(0,360)},100%,60%)`;

        confetti.style.pointerEvents="none";

        confetti.style.zIndex="99999";

        document.body.appendChild(confetti);

        confetti.animate([

            {

                transform:"translateY(0) rotate(0deg)"

            },

            {

                transform:
                `translateY(${window.innerHeight+100}px)
                rotate(${random(500,1500)}deg)`

            }

        ],{

            duration:random(2500,4500),

            easing:"linear"

        });

        setTimeout(()=>{

            confetti.remove();

        },4500);

    }

}

/* ==========================================================
   GIFT BONUS
========================================================== */

giftBox.addEventListener("click",()=>{

    createConfetti();

    launchFireworks();

});

/* ==========================================================
   FLOATING HEART BACKGROUND
========================================================== */

const floatingContainer =
document.querySelector(".floating-hearts");

function spawnBackgroundHeart(){

    const heart = document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="absolute";

    heart.style.left=random(0,100)+"vw";

    heart.style.bottom="-40px";

    heart.style.fontSize=random(12,28)+"px";

    heart.style.opacity=random(.2,.8);

    floatingContainer.appendChild(heart);

    heart.animate([

        {

            transform:"translateY(0) scale(1)",

            opacity:.8

        },

        {

            transform:`translateY(-120vh)
            translateX(${random(-100,100)}px)
            scale(1.6)`,

            opacity:0

        }

    ],{

        duration:random(8000,15000),

        easing:"linear"

    });

    setTimeout(()=>{

        heart.remove();

    },15000);

}

setInterval(spawnBackgroundHeart,800);

/* ==========================================================
   PARALLAX EFFECT
========================================================== */

const hero = document.querySelector(".hero");

document.addEventListener("mousemove",(e)=>{

    const moveX =
    (e.clientX/window.innerWidth-.5)*20;

    const moveY =
    (e.clientY/window.innerHeight-.5)*20;

    hero.style.transform=

    `translate(${moveX}px,${moveY}px)`;

});


/* ==========================================================
   SPARKLE PARTICLES
========================================================== */

function createSparkle(x, y){

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";

    sparkle.style.left = x + "px";

    sparkle.style.top = y + "px";

    sparkle.style.pointerEvents = "none";

    sparkle.style.fontSize = random(10,22) + "px";

    sparkle.style.zIndex = "99999";

    document.body.appendChild(sparkle);

    sparkle.animate([

        {

            transform:"translateY(0) scale(1)",

            opacity:1

        },

        {

            transform:`translateY(${random(-80,-150)}px)
            translateX(${random(-40,40)}px)
            scale(0)`,

            opacity:0

        }

    ],{

        duration:1200,

        easing:"ease-out"

    });

    setTimeout(()=>{

        sparkle.remove();

    },1200);

}

/* ==========================================================
   MOUSE SPARKLES
========================================================== */

let sparkleCooldown = 0;

document.addEventListener("mousemove",(e)=>{

    sparkleCooldown++;

    if(sparkleCooldown % 8 === 0){

        createSparkle(e.clientX,e.clientY);

    }

});

/* ==========================================================
   FLOATING WORDS
========================================================== */

const words = [

"Love",

"Forever",

"Adeline",

"Always",

"My Home",

"My Happiness",

"My Heart"

];

const floatingWordsContainer =
document.querySelector(".floating-words");

function createFloatingWord(){

    if(!floatingWordsContainer) return;

    const word = document.createElement("span");

    word.textContent =

    words[Math.floor(random(0,words.length))];

    word.style.left="-200px";

    word.style.top=random(0,90)+"%";

    floatingWordsContainer.appendChild(word);

    setTimeout(()=>{

        word.remove();

    },30000);

}

setInterval(createFloatingWord,5000);

/* ==========================================================
   SECRET MESSAGE
========================================================== */

window.addEventListener("scroll",()=>{

    const bottom =

    window.innerHeight + window.scrollY;

    if(bottom >= document.body.offsetHeight-30){

        secretMessage.style.display="flex";

    }

});

/* ==========================================================
   CLOSE SECRET MESSAGE
========================================================== */

const secretButton =

document.querySelector(".secret-card button");

if(secretButton){

secretButton.addEventListener("click",()=>{

secretMessage.style.display="none";

});

}

/* ==========================================================
   RANDOM FIREWORKS
========================================================== */

setInterval(()=>{

if(document.visibilityState==="visible"){

launchFireworks();

}

},12000);

/* ==========================================================
   HERO FADE EFFECT
========================================================== */

window.addEventListener("scroll",()=>{

const hero = document.querySelector(".hero");

const value = window.scrollY;

hero.style.opacity = 1 - value/900;

});

/* ==========================================================
   NAVIGATION ACTIVE LINK
========================================================== */

const navLinks =

document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

document.querySelectorAll("section").forEach(section=>{

const top=section.offsetTop-150;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/* ==========================================================
   LOVE MESSAGE CONSOLE
========================================================== */

console.log("%c❤️ Happy 4 Years & 2 Months ❤️",

"font-size:30px;color:#ff4fa0;font-weight:bold;");

console.log(

"%cMade with love for Adeline ❤️",

"font-size:18px;color:#ffffff;background:#ff4fa0;padding:10px;border-radius:10px;"
);

/* ==========================================================
   FINISH
========================================================== */

console.log(

"Website Initialized Successfully ❤️"

);