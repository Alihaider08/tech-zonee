
//SELECTORS
const body = document.body;
const navLinks = document.querySelectorAll(".navbar-links a");
const forms = document.querySelectorAll("form");


// DARK MODE 
const toggleDarkMode = () => {
  body.classList.toggle("dark-mode");
  const mode = body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("theme", mode);
};
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") body.classList.add("dark-mode");

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "d") toggleDarkMode();
});



// CONTACT FORM VALIDATION
const validateContactForm = () => {
  const requiredFields = ["firstName", "email", "companyName"];

  const isValid = requiredFields.every(name => {
    const field = document.querySelector(`[name="${name}"]`);
    return field && field.value.trim() !== "";
  });

  if (!isValid) {
    alert("Please complete all required fields.");
    return false;
  }

  alert("Your business inquiry has been submitted!");
  return true;
};

//welcome message
const showWelcome = () => {
  const hour = new Date().getHours();
  const time = hour < 12 ? "Good Morning" : "Good Evening";
  alert(`${time}! Welcome to my website 🚀`);
};

showWelcome();


//Scroll-to-Top Button
const topBtn = document.createElement("button");
topBtn.innerText = "⬆ Top";
topBtn.style.position = "fixed";
topBtn.style.bottom = "70px";
topBtn.style.right = "20px";
topBtn.style.display = "none";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});



//Shows alert if user inactive
let timer;

function resetTimer() {
    clearTimeout(timer);
    timer = setTimeout(() => {
        alert("You are inactive for a while!");
    }, 30000);
}

window.addEventListener("mousemove", resetTimer);
window.addEventListener("keydown", resetTimer);


//Detects online / offline state
window.addEventListener("offline", () => {
    alert("You are offline. Some features may not work.");
});

window.addEventListener("online", () => {
    alert("You are back online.");
});



