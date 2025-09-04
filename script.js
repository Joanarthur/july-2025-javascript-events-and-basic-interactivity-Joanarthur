// ====================
// Part 1: Event Handling
// ====================

// Dark mode toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Special Offer Button
const offerBtn = document.getElementById("offerBtn");
const offerText = document.getElementById("offerText");
offerBtn.addEventListener("click", () => {
  offerText.classList.toggle("hidden");
});


// ====================
// Part 2: Interactive FAQ Section
// ====================
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.classList.toggle("hidden");
  });
});


// ====================
// Part 3: Form Validation
// ====================
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from submitting

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  let errors = [];

  // Name validation
  if (name.length < 3) {
    errors.push("Name must be at least 3 characters long.");
  }

  // Email validation (regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    errors.push("Please enter a valid email address.");
  }

  // Password validation
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters long.");
  }

  // Show errors or success
  if (errors.length > 0) {
    formMessage.style.color = "red";
    formMessage.innerText = errors.join(" ");
  } else {
    formMessage.style.color = "green";
    formMessage.innerText = "✅ Form submitted successfully!";
  }
});
