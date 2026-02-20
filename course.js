const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const workshop = document.getElementById("workshop").value;

    if(name === "" || email === "" || workshop === "") {
        alert("Please fill all fields!");
        return;
    }

    let fee = 0;

    if(workshop === "AI & Machine Learning") fee = 70000;
    else if(workshop === "Full Stack Development") fee = 25000;
    else if(workshop === "Cloud & DevOps") fee = 50000;
    else if(workshop === "Cyber Security") fee = 65000;

    alert(
        "Registration Successful 🎉\n\n" +
        "Name: " + name +
        "\nWorkshop: " + workshop +
        "\nTotal Fee: ₹" + fee
    );

    form.reset();
});