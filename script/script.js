console.log("JS WORKING");

gsap.registerPlugin(ScrollTrigger);

/* ================= HERO INTRO ================= */
window.addEventListener("load", () => {

  const tl = gsap.timeline();

  tl.from(".hero-img-full", {
    filter: "blur(25px) grayscale(100%)",
    x: 100,
    duration: 1.3,
    ease: "power2.out"
  })

  .from(".exp-badge", {
    opacity: 0,
    y: 20,
    duration: 0.4
  }, "-=1")

  .from(".sub-services", {
    opacity: 0,
    y: 20,
    duration: 0.4
  }, "-=0.9")

  .from(".tall-heading", {
    opacity: 0,
    x: -100,
    duration: 1
  }, "-=0.7");

});



/* ================= NAVBAR HIDE ================= */
let last = window.scrollY;
const nav = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const current = window.scrollY;
  nav.classList.toggle("navbar-hidden", current > last && current > 100);
  last = current;
});


/* ================= TEXT GLOW ================= */
const glow = document.querySelector(".dynamic-glow");

window.addEventListener("mousemove", e => {
  const x = (e.clientX - innerWidth / 2) / 30;
  const y = (e.clientY - innerHeight / 2) / 30;
  glow.style.textShadow = `${x}px ${y}px 45px rgba(255,255,255,.45)`;
});


/* ================= EXPERIENCE ================= */


document.addEventListener("DOMContentLoaded", () => {

  const el = document.getElementById("exp-counter");
  if (!el) return;

  const start = new Date(2022, 10, 22); 
  // months are 0-indexed → 10 = November
  // yes JS is weird like this, welcome to suffering

  const now = new Date();

  const months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  el.textContent = Math.max(0, months);
});


/* ================= MAGNETIC BUTTON ================= */
document.querySelectorAll(".magnetic-btn").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .25}px, ${y * .25}px)`;
  });

  btn.addEventListener("mouseleave", () => btn.style.transform = "translate(0,0)");
});
/* =========================
OPEN CLOSE
========================= */

const openBtn = document.getElementById("openReels");
const closeBtn = document.getElementById("closeReels");
const overlay = document.querySelector(".reel-overlay");

openBtn.onclick = () => {
    overlay.classList.add("active");
    document.body.classList.add("reel-open");
};

closeBtn.onclick = closeReels;

function closeReels(){
    overlay.classList.remove("active");
    document.body.classList.remove("reel-open");
}

document.addEventListener("keydown", e=>{
    if(e.key==="Escape") closeReels();
});


/* =========================
RANDOM SHUFFLE
========================= */

const container = document.getElementById("reelContainer");

const items = Array.from(container.children);

items
.sort(()=>Math.random()-0.5)
.forEach(el=>container.appendChild(el));


/* =========================
AUTOPLAY CURRENT VIDEO
========================= */

const videos = document.querySelectorAll(".reel video");

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        const vid = entry.target;
        if(entry.isIntersecting){
            vid.play();
        } else {
            vid.pause();
        }
    });
},{threshold:0.7});

videos.forEach(v=>observer.observe(v));


/* =========================
LIKE SYSTEM
========================= */

document.querySelectorAll(".like-btn").forEach(btn=>{
    btn.onclick = ()=> btn.classList.toggle("active");
});


/* =========================
CREATE THIS → MAIL
========================= */

document.querySelectorAll(".create-btn").forEach(btn=>{
    btn.onclick = e=>{
        const reel = e.target.closest(".reel");
        const link = reel.dataset.link;

        const subject = encodeURIComponent("want to create this");
        const body = encodeURIComponent("Video reference:\n" + link);

        window.location.href =
        `https://mail.google.com/mail/?view=cm&fs=1&to=patilvaibhav5619@gmail.com&su=${subject}&body=${body}`;
    };
});
