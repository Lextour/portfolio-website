// script.js

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// TYPING EFFECT
const text = [
  "GRAPHIC DESIGNER",
  "UI/UX DESIGNER",
  "VIDEO EDITOR",
  "MOTION GRAPHICS ARTIST",
  "PHOTOGRAPHER",
  "CREATIVE THINKER"
];

let speed = 100;
let index = 0;
let char = 0;
let currentText = "";
let currentChar = "";

const typingText = document.getElementById("typing-text");

function type() {

  if(index >= text.length){
    index = 0;
  }

  currentText = text[index];
  currentChar = currentText.slice(0, ++char);

  typingText.textContent = currentChar;

  if(currentChar.length == currentText.length){

    index++;
    char = 0;

    setTimeout(type, 1500);

  } else {
    setTimeout(type, speed);
  }

}

type();

// SCROLL TOP BUTTON
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }

});

scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

});

// SCROLL ANIMATION
const cards = document.querySelectorAll(
  ".skill-card, .work-card, .stat-box"
);

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

    }

  });

});

cards.forEach(card => {

  card.style.opacity = "0";
  card.style.transform = "translateY(50px)";
  card.style.transition = ".6s";

  observer.observe(card);

});