const toggleTheme = document.getElementById("toggleTheme");
const rootHTML = document.documentElement

function changeTheme() {
    currentTheme = rootHTML.getAttribute("data-theme");

if(currentTheme === "dark") rootHTML.setAttribute("data-theme", "light")
else rootHTML.setAttribute("data-theme", "dark")

    toggleTheme.classList.toggle("bi-moon-stars-fill")
    toggleTheme.classList.toggle("bi-sun-fill")
}

toggleTheme.addEventListener("click", changeTheme);