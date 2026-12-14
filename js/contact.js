
document.addEventListener("DOMContentLoaded", function () {

    const feedbackForm = document.getElementById("feedbackForm");

    feedbackForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const type = document.getElementById("experienceType").value;
        const message = document.getElementById("message").value.trim();

        const recipient = "digitaldynamic.dev@gmail.com";

        const subject = encodeURIComponent("VizagVerse - Visitor Experience");

        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Experience Type: ${type}\n\n` +
            `Message:\n${message}`
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

        document.getElementById("successMessage").classList.add("show");

        window.location.href = mailtoLink;

    });

});
