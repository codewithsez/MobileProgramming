/* ---------------- HAMBURGER MENU ---------------- */
const hamburgerBtn = document.getElementById("hamburgerBtn");
const menu = document.getElementById("menu");

hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active"); 
  menu.classList.toggle("open");
});


/* ---------------- BOX ANIMATION ---------------- */
const box = document.getElementById('box');
const startBtn = document.getElementById('startBtn');
let animating = false;

function animateBox() {
  if (animating) return;
  animating = true;
  box.style.opacity = "1";

  setTimeout(() => {
    box.style.left = "200px";
    box.style.transform = "translateY(-30px)";
    box.style.backgroundColor = "#ffd5cd";
    box.style.width = "150px";
    box.style.height = "150px";
  }, 500);

  setTimeout(() => {
    box.style.left = "300px";
    box.style.backgroundColor = "#c1cefe";
    box.style.transform = "translateY(-60px) rotate(8deg)";
  }, 1800);

  setTimeout(() => {
    box.style.left = "150px";
    box.style.backgroundColor = "#f8e8ee";
    box.style.transform = "translateY(-30px) rotate(-8deg)";
    box.style.width = "180px";
    box.style.height = "180px";
  }, 3200);

  setTimeout(() => {
    box.style.left = "50px";
    box.style.backgroundColor = "#bde0fe";
    box.style.opacity = "0.6";
  }, 4600);

  setTimeout(() => {
    box.style.left = "0";
    box.style.transform = "translateY(0) rotate(0)";
    box.style.width = "120px";
    box.style.height = "120px";
    box.style.backgroundColor = "#a6e3e9";
    box.style.opacity = "1";
    animating = false;
  }, 6100);
}

startBtn.addEventListener('click', animateBox);
