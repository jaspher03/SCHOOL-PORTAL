const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Get login values
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;

    // Get registered account
    const savedAccount = localStorage.getItem("studentAccount");

    // Check if account exists
    if (!savedAccount) {
        alert("No student account found. Please register first.");
        return;
    }

    // Convert saved data back into an object
    const student = JSON.parse(savedAccount);

    // Check login information
    if (
        email === student.email &&
        password === student.password
    ) {

        alert(
            "Login successful! Welcome, " +
            student.firstName + "!"
        );

        // Open dashboard
        window.location.href = "dashboard.html";

    } else {

        alert("Incorrect email or password.");

    }

});