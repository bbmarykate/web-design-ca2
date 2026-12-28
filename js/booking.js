/* Booking form validation */

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const dateInput = document.getElementById("bookingDate");

// Prevent bookings for past dates
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Validate the booking form
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const fitnessClass = document.getElementById("fitnessClass").value;
  const bookingDate = dateInput.value;

  // Check that all fields are completed
  if (fullName === "" || email === "" ||
      fitnessClass === "" || bookingDate === "") {
    bookingMessage.textContent = "Please complete all fields.";
    bookingMessage.style.color = "red";
    return;
  }

  // Validate the full name
  if (fullName.split(/\s+/).length < 2) {
    bookingMessage.textContent = "Please enter your full name.";
    bookingMessage.style.color = "red";
    return;
  }

  // Validate the booking date
  if (bookingDate < dateInput.min) {
    bookingMessage.textContent = "Please select a valid future or current date.";
    bookingMessage.style.color = "red";
    return;
  }

  // Display a successful form submission
  bookingMessage.textContent =
    "Thank you, " + fullName + "! Your booking form has been completed successfully.";

  bookingMessage.style.color = "green";

  bookingForm.reset();
});