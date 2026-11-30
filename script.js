// ===== 1. MOBILE MENU =====
var menuBtn = document.getElementById("menu-btn");
var navLinks = document.getElementById("nav-links");

// open or close the menu when the button is clicked
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// close the menu after a link is clicked
var links = document.querySelectorAll(".nav-links a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
}

// Note: smooth scrolling is done in CSS using "scroll-behavior: smooth"


// ===== 2. PROJECT FILTER =====
var filterButtons = document.querySelectorAll(".filter-btn");
var projects = document.querySelectorAll(".project");

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {

    // remove "active" from all buttons, then add it to the clicked one
    for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");

    // find which category was clicked
    var category = this.getAttribute("data-filter");

    // show or hide each project
    for (var k = 0; k < projects.length; k++) {
      if (category == "all" || projects[k].classList.contains(category)) {
        projects[k].style.display = "block";
      } else {
        projects[k].style.display = "none";
      }
    }
  });
}


// ===== 3. CONTACT FORM VALIDATION =====
var form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // get values from the form (trim removes extra spaces)
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  var isValid = true;   // becomes false if any field is wrong

  // clear old messages
  document.getElementById("name-error").innerText = "";
  document.getElementById("email-error").innerText = "";
  document.getElementById("phone-error").innerText = "";
  document.getElementById("subject-error").innerText = "";
  document.getElementById("message-error").innerText = "";
  document.getElementById("success-msg").innerText = "";

  // check name
  if (name == "") {
    document.getElementById("name-error").innerText = "Please enter your name.";
    isValid = false;
  }

  // check email (must have @ and a dot)
  if (email == "") {
    document.getElementById("email-error").innerText = "Please enter your email.";
    isValid = false;
  } else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    document.getElementById("email-error").innerText = "Please enter a valid email.";
    isValid = false;
  }

  // check phone (must be exactly 10 digits)
  if (phone == "") {
    document.getElementById("phone-error").innerText = "Please enter your phone number.";
    isValid = false;
  } else if (phone.length != 10 || isNaN(phone)) {
    document.getElementById("phone-error").innerText = "Phone number must be 10 digits.";
    isValid = false;
  }

  // check subject
  if (subject == "") {
    document.getElementById("subject-error").innerText = "Please enter a subject.";
    isValid = false;
  }

  // check message (at least 10 characters)
  if (message == "") {
    document.getElementById("message-error").innerText = "Please enter your message.";
    isValid = false;
  } else if (message.length < 10) {
    document.getElementById("message-error").innerText = "Message must be at least 10 characters.";
    isValid = false;
  }

  // if everything is correct, show success message and clear the form
  if (isValid == true) {
    document.getElementById("success-msg").innerText = "Thank you, " + name + "! Your message has been sent.";
    form.reset();
  }
});


// ===== 4. BACK TO TOP BUTTON =====
var topBtn = document.getElementById("top-btn");

// show the button only after scrolling down 300px
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

// go to the top when clicked
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
