/* =====================================
   LOADER
===================================== */
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2000);
});
/* =====================================
   OPEN SURPRISE
===================================== */
/* const enterBtn = document.getElementById("enterBtn");
const content = document.getElementById("content");
enterBtn.addEventListener("click", () => {
    // hero.style.display = "none";
    content.style.display = "block";
    content.scrollIntoView({
        behavior: "smooth"
    });
    createConfetti(150);
}); */
const pages = document.querySelectorAll(".page");
const enterBtn = document.getElementById("enterBtn");
const content = document.getElementById("content");
let currentPage = 0;
// Show only one page
function showPage(index) {
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
    currentPage = index;
}
// Enter button
enterBtn.addEventListener("click", () => {
    document.querySelector(".hero").style.display = "none";
    content.style.display = "block";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    showPage(1); // Show the second page (Message)
    createConfetti(150); // Optional confetti
});
/* =====================================
   NEXT PAGE BUTTONS
===================================== */
/* const nextButtons = document.querySelectorAll(".next");
nextButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        pages[current].classList.remove("active");
        current++;
        if(current < pages.length){
            pages[current].classList.add("active");
        }
    });
}); */
document.querySelectorAll(".next").forEach(btn => {
    btn.addEventListener("click", () => {
        if (currentPage < pages.length - 1) {
            showPage(currentPage + 1);
            createConfetti(50);
        }
    });
});
/* =====================================
   MUSIC
===================================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const cd = document.getElementById("cd");
const bars = document.querySelector(".bars");

let playing = false;
musicBtn.addEventListener("click", () => {
    if (!playing) {
        music.play();
        cd.classList.add("playing");
        bars.classList.add("playing");
        musicBtn.innerHTML = "⏸ Pause Music";
        playing = true;
    } else {
        music.pause();
        cd.classList.remove("playing");
        bars.classList.remove("playing");
        musicBtn.innerHTML = "▶ Play Music";
        playing = false;
    }
});
/* extra: auto stop rotation when music ends */
music.addEventListener("ended", () => {
    cd.classList.remove("playing");
    musicBtn.innerHTML = "▶ Play Music";
    playing = false;
});




/* =====================================
   GIFT BOX
===================================== */
const gift = document.getElementById("giftBox");
const giftText = document.getElementById("giftText");
const wishes = [
    "❤️ Wishing you endless happiness!",
    "🎂 May all your dreams come true!",
    "🌹 Stay blessed forever!",
    "🎁 Happiness always follows you!",
    "✨ Keep smiling every day!",
    "💖 You deserve the very best!"
];
gift.addEventListener("click", () => {
    document.getElementById("disclaimer").style.display = "block";
    document.getElementById("giftBtn").disabled = false;
    document.getElementById("giftBtn").innerHTML = "Next ➜";
    const random = Math.floor(Math.random() * wishes.length);
    giftText.innerHTML = wishes[random];
    gift.style.transform = "scale(1.2) rotate(150deg)";
    setTimeout(() => {
        gift.style.transform = "scale(1)";
    }, 400);
});
/* =====================================
   BLOW CANDLE
===================================== */
const blow = document.getElementById("blow");
const flame = document.querySelector(".flame");
blow.addEventListener("click", () => {
    flame.style.display = "none";
    blow.style.display = "none";
    document.querySelector(".hidBtn").style.display = "block";
    createConfetti(300);
    // alert("🎉 Happy Birthday!");
});
/* =====================================
   CONFETTI
===================================== */
function createConfetti(total) {
    for (let i = 0; i < total; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.background =
            `hsl(${Math.random() * 360},90%,60%)`;
        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";
        document.body.appendChild(confetti);
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
/* =====================================
   FIREWORKS EFFECT
===================================== */
function createFirework(x, y) {
    for (let i = 0; i < 35; i++) {
        const spark = document.createElement("div");
        spark.className = "spark";
        document.body.appendChild(spark);
        const angle = (Math.PI * 2 / 35) * i;
        const distance = 60 + Math.random() * 80;
        spark.style.left = x + "px";
        spark.style.top = y + "px";
        spark.style.setProperty("--dx",
            Math.cos(angle) * distance + "px");
        spark.style.setProperty("--dy",
            Math.sin(angle) * distance + "px");
        spark.style.background =
            `hsl(${Math.random() * 360},90%,60%)`;
        setTimeout(() => spark.remove(), 1200);
    }
}
document.addEventListener("click", e => {
    createFirework(e.clientX, e.clientY);
});
/* =====================================
   FLOATING HEARTS
===================================== */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 18) + "px";
    heart.style.animationDuration =
        (5 + Math.random() * 4) + "s";
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 9000);
}
setInterval(createHeart, 900);
/* =====================================
   SCROLL REVEAL
===================================== */
const revealItems = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: .15 });
revealItems.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = ".8s";
    observer.observe(item);
});
/* =====================================
   IMAGE POPUP
===================================== */
document.querySelectorAll(".photos img")
    .forEach(img => {
        img.addEventListener("click", () => {
            const overlay = document.createElement("div");
            overlay.className = "lightbox";
            overlay.innerHTML =
                `<img src="${img.src}">`;
            document.body.appendChild(overlay);
            overlay.onclick = () => overlay.remove();
        });
    });
/* =====================================
   PART C - FINAL EFFECTS
===================================== */
/* ---------- AUTO CONFETTI ---------- */
setTimeout(() => {
    createConfetti(250);
}, 2500);
/* ---------- TYPEWRITER ---------- */
const message = document.querySelector(".message p");
if (message) {
    const originalText = message.innerText;
    message.innerText = "";
    let index = 0;
    function typeWriter() {
        if (index < originalText.length) {
            message.innerHTML += originalText.charAt(index);
            index++;
            setTimeout(typeWriter, 40);
        }
    }
    setTimeout(typeWriter, 1200);
}
/* ---------- BALLOON CREATOR ---------- */
function spawnBalloon() {
    const balloon = document.createElement("div");
    balloon.innerHTML = "🎈";
    balloon.className = "live-balloon";
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.fontSize = (35 + Math.random() * 25) + "px";
    balloon.style.animationDuration =
        (8 + Math.random() * 5) + "s";
    document.body.appendChild(balloon);
    setTimeout(() => {
        balloon.remove();
    }, 13000);
}
setInterval(spawnBalloon, 1800);
/* ---------- ENTER ANIMATION ---------- */
document.querySelectorAll("section").forEach((sec, i) => {
    sec.style.transition = ".8s";
    sec.style.transitionDelay = (i * 0.12) + "s";
});
/* ---------- RANDOM BACKGROUND ---------- */
const colors = [
    "linear-gradient(135deg,#ff758c,#ff7eb3)",
    "linear-gradient(135deg,#7f7fd5,#86a8e7,#91eae4)",
    "linear-gradient(135deg,#f6d365,#fda085)",
    "linear-gradient(135deg,#84fab0,#8fd3f4)",
    "linear-gradient(135deg,#ff9a9e,#fad0c4)"
];
setInterval(() => {
    document.body.style.background =
        colors[Math.floor(Math.random() * colors.length)];
}, 12000);
/* ---------- SECRET EASTER EGG ---------- */
let clicks = 0;
document.body.addEventListener("dblclick", () => {
    clicks++;
    if (clicks === 5) {
        createConfetti(600);
        alert("🎉 Secret Birthday Surprise! 🎂");
        clicks = 0;
    }
});


/* ---------- END ---------- */
console.log("Happy Birthday Website Loaded ❤️");