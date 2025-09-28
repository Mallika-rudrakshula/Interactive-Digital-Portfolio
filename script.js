const words = ["Software Developer", "Problem Solver", "Lifelong Learner"];
let i = 0;
const rotatingText = document.querySelector(".rotating-text");

function rotate() {
  rotatingText.textContent = words[i];
  i = (i + 1) % words.length;
  setTimeout(rotate, 1000);
}

rotate();


const cards = document.querySelectorAll('.my-card');
let index = 0;

setInterval(() => {
  // Remove glow from all cards
  cards.forEach(card => card.classList.remove('hover-glow'));

  // Add glow to the current card
  cards[index].classList.add('hover-glow');

  // Move to the next card in loop
  index = (index + 1) % cards.length;
}, 1200);
function toggleEducation(btn) {
  const eduDiv = document.getElementById("education-details");
  if (eduDiv.style.display === "none" || eduDiv.style.display === "") {
    eduDiv.style.display = "flex";
    btn.textContent = "Hide";
  } else {
    eduDiv.style.display = "none";
    btn.textContent = "Click here";
  }
}

function toggleSkills(btn) {
  const skillDiv = document.getElementById("skills-details");
  if (skillDiv.style.display === "none" || skillDiv.style.display === "") {
    skillDiv.style.display = "flex";
    btn.textContent = "Hide";
  } else {
    skillDiv.style.display = "none";
    btn.textContent = "Click here";
  }
}

function toggleProjects(btn) {
  const projDiv = document.getElementById("project-details");
  if (projDiv.style.display === "none" || projDiv.style.display === "") {
    projDiv.style.display = "flex";
    btn.textContent = "Hide";
  } else {
    projDiv.style.display = "none";
    btn.textContent = "Click here";
  }
}

function openForm(e) {
  e.preventDefault(); // prevent default form submission
  window.open("https://forms.gle/yourformlink", "_blank"); // open Google Form in new tab
}




