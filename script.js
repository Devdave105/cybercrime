const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Optional small fade-in on scroll effect
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

document.querySelectorAll('.safety-card').forEach(card => {
  observer.observe(card);
});

// Animate tip cards on scroll
const tipsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
});

document.querySelectorAll('.tip-card').forEach(card => {
  tipsObserver.observe(card);
});
// Mobile tap reveal
const tipCards = document.querySelectorAll('.tip-card');

tipCards.forEach(card => {
  card.addEventListener('click', () => {
    // Only apply for touch devices
    if (window.innerWidth <= 768) {
      card.classList.toggle('active');
    }
  });
});


// Cyber Awareness Interactive Demo
const demoCards = document.querySelectorAll('.demo-card');
const demoAnswer = document.getElementById('demoAnswer');

demoCards.forEach(card => {
  card.addEventListener('click', () => {
    demoCards.forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    const isCorrect = card.getAttribute('data-correct') === 'true';
    const explanation = card.getAttribute('data-explanation');

    demoAnswer.innerHTML = `
      <h3>${isCorrect ? '<i class="fa-solid fa-circle-check"></i> Correct!' : '<i class="fa-solid fa-circle-xmark"></i> Oops!'}</h3>
      <p>${explanation}</p>
    `;

    demoAnswer.style.borderColor = isCorrect ? "#00ff7f" : "#ff4d4d";
    demoAnswer.style.boxShadow = isCorrect
      ? "0 0 20px rgba(0, 255, 127, 0.3)"
      : "0 0 20px rgba(255, 77, 77, 0.3)";
  });
});

// Add fade-in animation for threat cards
const threatCards = document.querySelectorAll('.threat-card');

const threatObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.2 });

threatCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'all 0.6s ease';
  threatObserver.observe(card);
});

// Attraction section animation on scroll
const attraction = document.querySelector('.attraction-content');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  if (scrollPos > 100) {
    attraction.style.transform = `translateY(${scrollPos * 0.1}px)`;
  }
});

// // Handle report form submission
// const reportForm = document.querySelector('.report-form');

// reportForm.addEventListener('submit', (e) => {
//   e.preventDefault();

//   const name = document.getElementById('name').value.trim();
//   const email = document.getElementById('email').value.trim();
//   const type = document.getElementById('type').value;
//   const details = document.getElementById('details').value.trim();

//   if (!name || !email || !type || !details) {
//     alert('Please fill out all fields before submitting.');
//     return;
//   }

//   alert('✅ Your report has been successfully submitted.\nThank you for helping us keep the web safe!');
//   reportForm.reset();
// });

document.querySelector("#creativeReportForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const successMessage = document.querySelector(".form-success");
  successMessage.style.display = "block";
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 4000);
  this.reset();
});
const slider = document.querySelector('.reviews-slider');
const reviewCards = document.querySelectorAll('.review-card');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let index = 0;

function updateSlider() {
  const cardWidth = reviewCards[0].offsetWidth + 24; // include gap
  slider.style.transform = `translateX(${-index * cardWidth}px)`;
}

// Next button
nextBtn.addEventListener('click', () => {
  if(index < reviewCards.length - visibleCards()) {
    index++;
  } else {
    index = 0;
  }
  updateSlider();
});

// Prev button
prevBtn.addEventListener('click', () => {
  if(index > 0) {
    index--;
  } else {
    index = reviewCards.length - visibleCards();
  }
  updateSlider();
});

// Calculate visible cards based on screen width
function visibleCards() {
  if(window.innerWidth >= 900) return 3;
  if(window.innerWidth >= 600) return 2;
  return 1;
}

// Auto slide every 5 seconds
setInterval(() => {
  if(index < reviewCards.length - visibleCards()) {
    index++;
  } else {
    index = 0;
  }
  updateSlider();
}, 5000);

// Update on resize
window.addEventListener('resize', updateSlider);


function showDemo(id) {
  const outputs = document.querySelectorAll('.demo-output');
  outputs.forEach(output => output.style.display = 'none'); // hide all

  const target = document.getElementById(id);
  target.style.display = 'block'; // show selected demo
}
function showSignal(id) {
  const outputs = document.querySelectorAll('.signal-output');
  outputs.forEach(output => output.style.display = 'none'); // hide all signals

  const target = document.getElementById(id);
  target.style.display = 'block'; // show selected signal
}


