// 1. Dark / light mode button
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Contact form check
const form = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkEmail() {
  const email = emailInput.value.trim();
  let message = "";

  if (email === "") {
    message = "Please enter your email address.";
  } else if (!emailPattern.test(email)) {
    message = "Please enter a valid email, like name@example.com.";
  }

  emailError.textContent = message;
  emailInput.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  formStatus.textContent = "";

  // check the email first, then the other required fields
  if (checkEmail() && form.reportValidity()) {
    formStatus.textContent = "Form checked. (Demo only: nothing is sent.)";
    form.reset();
  }
});

emailInput.addEventListener("input", function () {
  if (emailError.textContent !== "") checkEmail();
});

// 3. Back to top button
const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  topButton.hidden = window.scrollY < 300;
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});