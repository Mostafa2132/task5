// Mobile menu toggle
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  menu.classList.toggle("hidden");
}

// Check if dark mode is enabled
if (localStorage.getItem("darkMode") === "true") {
  document.documentElement.classList.add("dark");
  document.getElementById("darkModeIcon").classList.replace("fa-moon", "fa-sun");
}

// Dark mode toggle
document.getElementById("darkModeBtn").addEventListener("click", () => {
if(document.documentElement.classList.contains("dark")) {
  document.documentElement.classList.remove("dark");
  localStorage.setItem("darkMode", "false");

  document.getElementById("darkModeIcon").classList.replace("fa-sun", "fa-moon");
} else {
  document.documentElement.classList.add("dark");
  document.getElementById("darkModeIcon").classList.replace("fa-moon", "fa-sun");
  localStorage.setItem("darkMode", "true");

}
});

// Init AOS
AOS.init({
  duration: 1000,
  once: true,
});
