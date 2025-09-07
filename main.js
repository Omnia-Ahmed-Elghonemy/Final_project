function toggleTheme() {
  const body = document.body;
  body.classList.toggle("theme-light");
}


document.getElementById("cta").addEventListener("click", function () {
  alert("Nice! Buttons provide visual and motion feedback via CSS.");
});
const form = document.querySelector(".contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const emailInput = document.getElementById("email");
  const emailValue = emailInput.value;

  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailValue)) {
    alert("⚠️ Please enter a valid email address!");
    emailInput.focus();
    return;
  }

  alert("✅ Form submitted successfully!");
  form.reset();
});
