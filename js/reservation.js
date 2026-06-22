/*=========================================
        RESERVATION
=========================================*/

const form = document.getElementById("reservationForm");

if (form) {

    // Prevent past dates
    const dateInput = document.getElementById("date");

    const today = new Date().toISOString().split("T")[0];

    dateInput.min = today;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value;
        const guests = document.getElementById("guests").value;
        const occasion = document.getElementById("occasion").value;
        const message = document.getElementById("message").value.trim();

        // Change this to the restaurant's WhatsApp number
        const whatsappNumber = "9798750539";

        const whatsappMessage =
`🍽️ *New Table Reservation*

👤 Name: ${name}

📞 Phone: ${phone}

📅 Date: ${date}

👥 Guests: ${guests}

🎉 Occasion: ${occasion}

📝 Special Request:
${message || "None"}
`;

        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
            "_blank"
        );

        form.reset();

    });

}