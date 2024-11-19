//splash
let splash = document.querySelector(".splash");
let header = document.querySelector(".display-header");
document.addEventListener("DOMContentLoaded", (e) => {
  setTimeout(() => {
    splash.classList.add("display-none");
    header.classList.add("display");
  
  }, 3000);
});


// toogle bar slide bar
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("navigation");

const body = document.body;

navToggle.addEventListener("click", () => {
  console.log("Toggle button clicked!");
  navLinks.classList.toggle("active");
  body.classList.toggle("scroll");
  navToggle.classList.toggle("fa-bars");
  navToggle.classList.toggle("fa-times");
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    // check if the clicked element is an anchor tag
    body.classList.remove("scroll");
    navLinks.classList.remove("active");
    navToggle.classList.remove("fa-times");
    navToggle.classList.add("fa-bars");
  }
});
//contactform
const form = document.getElementById("contact-form");
const submitButton = document.querySelector('button[type="submit"]');

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) {
    console.error("Form is not valid");
    return;
  }
  const formData = new FormData(form);
  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        submitButton.textContent = "Send Successful";
        submitButton.innerHTML +=
          '    <i class="fa-solid fa-envelope-circle-check"></i>';
        submitButton.disabled = true;

        // Clear form fields
        form.reset();
        setTimeout(() => {
          submitButton.textContent = "Send";
          submitButton.disabled = false;
        }, 5000); // 3 seconds
      } else {
        console.error("Error:", data.error);
        submitButton.textContent = "not sent";
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
});
function validateForm() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const errorClass = "error";

  if (nameInput.value.trim() === "") {
    nameInput.classList.add(errorClass);
    nameInput.placeholder = "Please enter your name";
    return false;
  } else {
    nameInput.classList.remove(errorClass);
    nameInput.placeholder = "Name";
  }

  if (emailInput.value.trim() === "") {
    emailInput.classList.add(errorClass);
    emailInput.placeholder = "Please enter your email";
    return false;
  } else if (!validateEmail(emailInput.value)) {
    emailInput.classList.add(errorClass);
    emailInput.placeholder = "Please enter a valid email";
    return false;
  } else {
    emailInput.classList.remove(errorClass);
    emailInput.placeholder = "Email";
  }

  if (messageInput.value.trim() === "") {
    messageInput.classList.add(errorClass);
    messageInput.placeholder = "Please enter a message";
    return false;
  } else {
    messageInput.classList.remove(errorClass);
    messageInput.placeholder = "Message";
  }

  return true;
}

function validateEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}
//skills section
let html = document.getElementById("html");
let css = document.getElementById("css");
let javascript = document.getElementById("javascript");
let counter1 = 0;
let counter2 = 0;
let counter3 = 0;

setInterval(() => {
  if (counter1 == 80) {
    clearInterval();
  } else {
    counter1 += 1;
    html.innerHTML = counter1 + "%";
  }
}, 25);

setInterval(() => {
  if (counter2 == 70) {
    clearInterval();
  } else {
    counter2 += 1;
    css.innerHTML = counter2 + "%";
  }
}, 30);

setInterval(() => {
  if (counter3 == 50) {
    clearInterval();
  } else {
    counter3 += 1;
    javascript.innerHTML = counter3 + "%";
  }
}, 40);
//gallary slider
const slides = document.querySelectorAll(".gallary-box");

const img = document.querySelectorAll(".description");
let currentSlides = 0;
let slideshowInterval;

// Add CSS transition to slides
slides.forEach((slide) => {
  slide.style.transition = "transform 0.5s ease-in-out";
});

slideshowInterval = setInterval(() => {
  // Hide current slide
  slides[currentSlides].style.transform = "translateX(-100%)";

  // Show next slide
  currentSlides = (currentSlides + 1) % slides.length;
  slides[currentSlides].style.transform = "translateX(0)";
}, 3000);

img.forEach((slide, index) => {
  slide.addEventListener("mouseover", () => {
    clearInterval(slideshowInterval);
    slides[index].style.transform = "scale(1.01)"; // scale the corresponding gallery box
  });

  slide.addEventListener("mouseout", () => {
    slideshowInterval = setInterval(() => {
      // Hide current slide
      slides[currentSlides].style.transform = "translateX(-100%)";

      // Show next slide
      currentSlides = (currentSlides + 1) % slides.length;
      slides[currentSlides].style.transform = "translateX(0)";
    }, 3000);
    slides[index].style.transform = "scale(1)"; // reset the gallery box scale
  });
});

const htmlHover = document.getElementById("htmlhover");
const cssHover = document.getElementById("csshover");
const jsHover = document.getElementById("javascripthover");

const anjava = document.querySelector("svg .javascript");
const ancss = document.querySelector("svg .css");
const anhtml = document.querySelector("svg .html");

cssHover.addEventListener("mouseover", () => {
  // code to execute when mouseover event occurs
  console.log("Mouse over css hover element!");
  ancss.style.animation = "css 2.5s linear forwards";
  startCounter(css, 70);
});

cssHover.addEventListener("mouseout", () => {
  // code to execute when mouseout event occurs
  ancss.style.animation = "none";
});

jsHover.addEventListener("mouseover", () => {
  // code to execute when mouseover event occurs
  console.log("Mouse over java hover element!");
  anjava.style.animation = "javascript 2s linear forwards";
  startCounter(javascript, 50);
});

jsHover.addEventListener("mouseout", () => {
  // code to execute when mouseout event occurs

  console.log("Mouse out java hover element!");
  anjava.style.animation = "none";
});
htmlHover.addEventListener("mouseover", () => {
  // code to execute when mouseover event occurs
  console.log("Mouse over html hover element!");
  anhtml.style.animation = "html 2s linear forwards";
  startCounter(html, 80);
});
htmlHover.addEventListener("mouseout", () => {
  console.log("Mouse out html hover element!");
  anhtml.style.animation = "none";
});

function startCounter(element, maxCount, interval) {
  let counter = 0;
  const intervalId = setInterval(() => {
    if (counter >= maxCount) {
      clearInterval(intervalId);
    } else {
      counter++;
      element.innerHTML = counter + "%";
    }
  }, interval);
}

//animation
document.addEventListener("DOMContentLoaded", () => {
  const animationElements = document.querySelectorAll(".animation-effect");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("hide"); // Remove 'hide' class

          entry.target.classList.add("show"); // Add 'show' class when in view
        } else {
          entry.target.classList.add("hide"); // Add 'hide' class when out of view
          entry.target.classList.remove("show"); // Remove 'show' class
        }
      });
    },
    { threshold: 0.3 }
  ); // Adjust the threshold as needed

  animationElements.forEach((element) => {
    observer.observe(element); // Observe each element
  });
});
// dark mode
const darkTheme = document.querySelector(".dark-mode");
const toggleButton = document.getElementById("dark-mode"); // Ensure this ID matches your HTML

// Check for saved user preference, if any, and set the initial state
if (localStorage.getItem("dark-mode") === "enabled") {
  document.body.classList.add("dark-theme");
  darkTheme.classList.add("toogle-color");
  const circle = document.querySelector(".circle");
  circle.classList.add("transformed");
  circle.classList.add("circle-color");
  const miniCircle = document.querySelector(".mini-circle");
  miniCircle.classList.add("dark-mini-circle");
  const heroSection = document.querySelector(".herosection");
  heroSection.classList.add("herosection-dark");

  const box = document.querySelectorAll(".box");
  box.forEach((box) => {
    box.classList.add("box-dark");
  });
  const aboutElements = document.querySelectorAll(
    ".aboutt, .experience, .internship, .educationn"
  );
  aboutElements.forEach((about) => {
    about.classList.add("about-dark");
  });
  const gallary = document.querySelector(".gallary");
  gallary.classList.add("gallary-dark");

  const contactPage = document.querySelector(".contact-page");
  contactPage.classList.add("contact-dark");
  const coverSkill = document.querySelector(".cover");
  coverSkill.classList.add("cover-dark");
  toggleButton.checked = true; // Set toggle to checked
}

// Add event listener for toggle button click
toggleButton.addEventListener("click", function () {
  // Toggle the transformed class on the circle
  const circle = document.querySelector(".circle");
  circle.classList.toggle("transformed");

  // Toggle the dark-theme class on the body
  document.body.classList.toggle("dark-theme");
  darkTheme.classList.toggle("toogle-color");
  circle.classList.toggle("circle-color");
  const miniCircle = document.querySelector(".mini-circle");
  miniCircle.classList.toggle("dark-mini-circle");

  const heroSection = document.querySelector(".herosection");
  heroSection.classList.toggle("herosection-dark");

  const box = document.querySelectorAll(".box");
  box.forEach((box) => {
    box.classList.toggle("box-dark");
  });
  const aboutElements = document.querySelectorAll(
    ".aboutt, .experience, .internship, .educationn"
  );
  aboutElements.forEach((about) => {
    about.classList.toggle("about-dark");
  });
  const gallary = document.querySelector(".gallary");
  gallary.classList.toggle("gallary-dark");

  const contactPage = document.querySelector(".contact-page");
  contactPage.classList.toggle("contact-dark");
  const coverSkill = document.querySelector(".cover");
  coverSkill.classList.toggle("cover-dark");

  // Save user preference in localStorage
  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("dark-mode", "enabled");
  } else {
    localStorage.setItem("dark-mode", "disabled");
  }
});

// fire base
