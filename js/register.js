const registerForm = document.querySelector("form");

registerForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get values from inputs
    const firstName = document.querySelector("#first-name").value.trim();
    const lastName = document.querySelector("#last-name").value.trim();
    const studentId = document.querySelector("#student-id").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirm-password").value;

    // Check empty fields
    if (
        firstName === "" ||
        lastName === "" ||
        studentId === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    // Check password length
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    // Check passwords
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Create student account object
    const student = {
        firstName: firstName,
        lastName: lastName,
        studentId: studentId,
        email: email,
        password: password
    };

    // Save account in browser
    localStorage.setItem(
        "studentAccount",
        JSON.stringify(student)
    );

    alert("Registration successful!");

    // Go to login page
    window.location.href = "index.html";
});