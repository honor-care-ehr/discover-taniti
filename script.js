document.addEventListener("DOMContentLoaded", function () {

    const menu = document.querySelector(".menu-toggle");
    const nav = document.getElementById("navigation");

    if (menu && nav) {
        function closeMenu() {
            nav.classList.remove("active");
            menu.setAttribute("aria-expanded", "false");
            menu.textContent = "☰ Menu";
        }

        menu.addEventListener("click", function () {
            const open = nav.classList.toggle("active");
            menu.setAttribute("aria-expanded", String(open));
            menu.textContent = open ? "✕ Close" : "☰ Menu";
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("active")) {
                closeMenu();
                menu.focus();
            }
        });
    }

    const form = document.getElementById("booking-form");
    const option = document.getElementById("booking-option");
    const arrival = document.getElementById("arrival-date");
    const departure = document.getElementById("departure-date");
    const message = document.getElementById("form-message");

    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const selected = params.get("option");

    if (Array.from(option.options).some(o => o.value === selected)) {
        option.value = selected;
    }

    function formatDate(date) {
        return date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");
    }

    const today = formatDate(new Date());
    arrival.min = today;
    departure.min = today;

    function updateDates() {
        departure.setCustomValidity("");

        if (!arrival.value) {
            departure.min = today;
            return;
        }

        const lodging = [
            "hostel", "hotel", "resort", "bed-breakfast"
        ].includes(option.value);

        const minimum = new Date(arrival.value + "T12:00:00");

        if (lodging) {
            minimum.setDate(minimum.getDate() + 1);
        }

        departure.min = formatDate(minimum);

        if (departure.value && departure.value < departure.min) {
            departure.value = "";
        }
    }

    arrival.addEventListener("change", updateDates);
    option.addEventListener("change", updateDates);
    departure.addEventListener("change", updateDates);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const booking = option.options[option.selectedIndex].text;

        form.reset();

        message.textContent =
            "Your demonstration booking for " + booking +
            " was completed successfully. No reservation was made, " +
            "no payment was collected, and no information was transmitted.";

        message.hidden = false;
        message.setAttribute("tabindex", "-1");
        message.focus();
    });

    form.addEventListener("reset", function () {
        message.hidden = true;
        message.textContent = "";
        departure.min = today;
        departure.setCustomValidity("");
    });

    updateDates();
});
