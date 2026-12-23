const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const selectedEvent = document.getElementById("event").value;

    message.textContent =
        "Congratulations " + name +
        "! You have successfully registered for " +
        selectedEvent + ".";
    form.reset();

});


const contactForm = document.getElementById("contactForm");

const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    contactStatus.textContent =
        "Thank you " + name + "! Your message has been received.";

    contactStatus.style.color = "green";

    contactForm.reset();

});