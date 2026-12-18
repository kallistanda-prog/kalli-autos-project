









const themeToggle = document.getElementById("themeToggle");

// Check previously saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle between dark and light mode
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }

});













const budgetForm = document.getElementById("budgetForm");

if (budgetForm) {

    budgetForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const budget = document.getElementById("budget").value;
        const category = document.getElementById("category").value;

        const message = document.getElementById("budgetMessage");

        message.textContent =
            "Thank you! Your budget of GHS " + budget +
            " for " + category +
            " has been received. We will help you find a suitable car.";

    });

}
