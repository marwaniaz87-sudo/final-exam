// Wait for the DOM to fully load before attaching event listeners
document.addEventListener('DOMContentLoaded', function () {
  // 1. DOM Element Selections (Meaningful variable names - Task 5)
  const welcomeButton = document.getElementById('welcomeBtn');
  const welcomeAlertBox = document.getElementById('welcomeAlert');
  const welcomeTextSpan = document.getElementById('welcomeText');

  const themeToggleButton = document.getElementById('themeToggleBtn');
  const aboutSectionContainer = document.getElementById('aboutContainer');

  const contactForm = document.getElementById('contactForm');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('emailAddress');
  const subjectInput = document.getElementById('subjectLine');
  const messageInput = document.getElementById('messageText');
  const formSuccessBox = document.getElementById('formSuccessMessage');

  // 2. Interactive Feature 1: Display Welcome Message on Button Click (Task 4.1)
  function displayWelcomeMessage() {
    const currentHour = new Date().getHours();
    let timeGreeting = 'Welcome';

    // Conditional statement based on time of day (Task 4.6)
    if (currentHour < 12) {
      timeGreeting = 'Good morning';
    } else if (currentHour < 18) {
      timeGreeting = 'Good afternoon';
    } else {
      timeGreeting = 'Good evening';
    }

    welcomeTextSpan.textContent = `${timeGreeting}! Thank you for visiting my student portfolio. Feel free to explore my projects below.`;
    welcomeAlertBox.classList.remove('d-none');
  }

  welcomeButton.addEventListener('click', displayWelcomeMessage);

  // 3. Interactive Feature 2: Change Section Background Color (Task 4.2)
  let isAlternateTone = false;

  function toggleSectionBackground() {
    isAlternateTone = !isAlternateTone;

    if (isAlternateTone) {
      aboutSectionContainer.classList.add('alt-tone');
      themeToggleButton.textContent = 'RESTORE ORIGINAL TONE';
    } else {
      aboutSectionContainer.classList.remove('alt-tone');
      themeToggleButton.textContent = 'SWITCH SECTION TONE';
    }
  }

  themeToggleButton.addEventListener('click', toggleSectionBackground);

  // 4. Interactive Feature 3 & 4: Contact Form Validation & No-Refresh Success Message (Task 4.3 & 4.4)
  function validateContactForm(event) {
    event.preventDefault(); // Prevent page refresh

    // Clear previous error messages
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('subjectError').textContent = '';
    document.getElementById('messageError').textContent = '';
    formSuccessBox.classList.add('d-none');

    let isFormValid = true;

    const nameValue = fullNameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const subjectValue = subjectInput.value.trim();
    const messageValue = messageInput.value.trim();

    // Validate Name
    if (nameValue.length < 2) {
      document.getElementById('nameError').textContent = 'Please enter your full name (at least 2 characters).';
      isFormValid = false;
    }

    // Validate Email using simple pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
      isFormValid = false;
    }

    // Validate Subject
    if (subjectValue === '') {
      document.getElementById('subjectError').textContent = 'Please enter a subject for your message.';
      isFormValid = false;
    }

    // Validate Message
    if (messageValue.length < 10) {
      document.getElementById('messageError').textContent = 'Please write a message of at least 10 characters.';
      isFormValid = false;
    }

    // If all fields pass validation, show success message without refreshing
    if (isFormValid) {
      formSuccessBox.textContent = `Thank you, ${nameValue}! Your message regarding "${subjectValue}" has been received.`;
      formSuccessBox.classList.remove('d-none');
      contactForm.reset();
    }
  }

  contactForm.addEventListener('submit', validateContactForm);
});
