const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(e){
    e.preventDefault();

    // Simple HTML5 validation is already active; this is extra confirmation
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(!name || !email || !message){
        formMessage.textContent = "Please fill out all required fields.";
        formMessage.style.color = "red";
        return;
    }

    // Normally, here you would send the data to a server or email endpoint.
    // For now, we'll simulate a successful submission.
    formMessage.textContent = "Thank you! Your message has been sent.";
    formMessage.style.color = "green";

    form.reset();
});
