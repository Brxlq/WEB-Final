AOS.init({
  duration: 1000,
  once: true,
  offset: 150
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert(" Message Sent Successfully!");
  const modal = bootstrap.Modal.getInstance(document.getElementById("contactModal"));
  modal.hide();
  this.reset();
});

// Typed.js
var typed = new Typed('.typed-text', {
  strings: [
    "I'm Web Designer ",
    "I'm UI Designer ",
    "I'm Creator "
  ],
  typeSpeed: 70,
  backSpeed: 50,
  backDelay: 1500,
  loop: true,
  showCursor: false
});


function sendMail(){
    let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,

    }

    emailjs.send("service_qguvrkr", "template_fl5fne9", parms)
}


/* Skills part */

document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress-bar");

  const animateProgress = (bar) => {
    const target = bar.getAttribute("data-target");
    bar.style.width = "0%";
    let width = 0;

    const interval = setInterval(() => {
      if (width >= target) {
        clearInterval(interval);
      } else {
        width++;
        bar.style.width = width + "%";
      }
    }, 3); 
  };

  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgress(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => {
    observer.observe(bar);
  });
});

/* Theme */

const themeSwitch = document.getElementById('checkbox');
const body = document.body;

themeSwitch.addEventListener('change', () => {
  body.classList.toggle('light-theme');
  localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
});

if(localStorage.getItem('theme') === 'light'){
  body.classList.add('light-theme');
  themeSwitch.checked = true;
} else {
  body.classList.remove('light-theme');
  themeSwitch.checked = false;
}

// Validation

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  
  if (!name || !email) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  
  formMessage.style.color = "green";
  formMessage.textContent = "Thank you for your feedback! I’ll get back to you soon.";


  document.getElementById("contactForm").reset();
});

/* Back to top */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* */
