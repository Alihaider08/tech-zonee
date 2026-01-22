
//SELECTORS
const body = document.body;
const navLinks = document.querySelectorAll(".navbar-links a");
const forms = document.querySelectorAll("form");

// NAVBAR LINK HOVER EFFECT CSS
const navHoverStyles = `
  nav a {
    position: relative;
    color: #fff;
    text-decoration: none;
    margin: 0 12px;
    transition: color 0.3s ease;
  }

  nav a::after {
    content: '';
    position: absolute;
    width: 0%;
    height: 2px;
    left: 0;
    bottom: -4px;
    background-color: #00c6ff;
    transition: width 0.3s ease;
  }

  nav a:hover {
    color: #00c6ff;
  }

  nav a:hover::after {
    width: 100%;
  }

  /* Dark Mode Adaptation */
  body.dark-mode nav a:hover {
    color: #00e5ff;
  }

  body.dark-mode nav a::after {
    background-color: #00e5ff;
  }
`;

// Inject the hover styles into the document
const styleTagNav = document.createElement("style");
styleTagNav.innerHTML = navHoverStyles;
document.head.appendChild(styleTagNav);


document.addEventListener("DOMContentLoaded", () => {

  const body = document.body;

  /* 🌙 Dark Mode Button */
  const darkBtn = document.createElement("button");
  darkBtn.innerText = "🌙 Dark";

  Object.assign(darkBtn.style, {
    marginLeft: "15px",
    padding: "10px 18px",
    borderRadius: "20px",
    border: "1px solid #fff",
    background: "black",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease"
  });

  const navbar = document.querySelector("nav");
  if (navbar) navbar.appendChild(darkBtn);

  const toggleDarkMode = () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    darkBtn.innerText = isDark ? "☀ Light" : "🌙 Dark";
  };

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    darkBtn.innerText = "☀ Light";
  }

  darkBtn.addEventListener("click", toggleDarkMode);

  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "d") toggleDarkMode();
  });

  /* ⬆ Scroll To Top Button */
  const topBtn = document.createElement("button");
  topBtn.innerText = "⬆";

  Object.assign(topBtn.style, {
    position: "fixed",
    bottom: "25px",
    right: "25px",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg,#00c6ff,#0072ff)",
    color: "#fff",
    fontSize: "20px",
    cursor: "pointer",
    display: "none",
    zIndex: "9999"
  });

  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.style.display =
      document.documentElement.scrollTop > 300 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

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
  if (!sessionStorage.getItem("welcomeShown")) {
    const hour = new Date().getHours();
    const time = hour < 12 ? "Good Morning" : "Good Evening";

    alert(`${time}! Welcome to my website 🚀`);

    sessionStorage.setItem("welcomeShown", "true");
  }
};

showWelcome();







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



