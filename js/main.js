
// PAINT DIVAH NIGERIA - CONTACT FORM

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contact-name").value.trim();
        const phone = document.getElementById("contact-phone").value.trim();
        const service = document.getElementById("contact-service").value;
        const message = document.getElementById("contact-message").value.trim();

        const whatsappNumber = "2347039199976";

        const whatsappMessage =
            `Hello Paint Divah Nigeria,

My name is ${name}.
My phone number is ${phone}.
Service required: ${service}.

Enquiry:
${message}

I look forward to hearing from you.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");
    });
}

