       const savedAccount =
            localStorage.getItem("studentAccount");

        if (!savedAccount) {

            window.location.href = "login.html";

        }


        const student =
            JSON.parse(savedAccount);


        document.querySelector("#welcome").textContent =
            "Welcome, " + student.firstName + " " + student.lastName + "!";


        document.querySelector("#logout").addEventListener(
            "click",
            function() {

                window.location.href = "index.html";

            }
        );
