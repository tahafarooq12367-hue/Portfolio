// Typewriter effect for Hero section
const words = ["Web", "Mobile Apps", "WordPress", "AI/ML"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
  currentWord = words[i];
  const typingText = document.getElementById("typing-text");
  
  if (!typingText) return;

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, j - 1);
    j--;
    if (j == 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  } else {
    typingText.textContent = currentWord.substring(0, j + 1);
    j++;
    if (j == currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1500); // Pause at end of word
      return;
    }
  }

  const speed = isDeleting ? 100 : 200;
  setTimeout(type, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  // Hide preloader
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hide');
    }, 800);
  });
  // Fallback — hide after 3s no matter what
  setTimeout(() => preloader.classList.add('hide'), 3000);
  // Check if we are on a page with the typewriter element
  if (document.getElementById("typing-text")) {
    type();
  }
  
  console.log('Portfolio website initialized');
  
  // Project Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.project-card-wrapper');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      // Filter projects
      projects.forEach(project => {
        const categoryAttr = project.getAttribute('data-category') || '';
        const categories = categoryAttr.split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          project.classList.remove('hide');
          project.classList.add('show');
        } else {
          project.classList.remove('show');
          project.classList.add('hide');
        }
      });
    });
  });

  // Contact form — Formspree submission
  const contactForm = document.getElementById('contact-form');
  console.log('Contact form found:', contactForm);

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      console.log('Form submitted');

      const btn     = document.getElementById('cf-submit-btn');
      const btnText = document.getElementById('cf-btn-text');
      const btnIcon = document.getElementById('cf-btn-icon');
      const success = document.getElementById('cf-success');
      const error   = document.getElementById('cf-error');

      btn.disabled = true;
      btnText.textContent = 'Sending...';
      btnIcon.style.display = 'none';
      success.style.display = 'none';
      error.style.display   = 'none';

      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        const data = await res.json();
        console.log('Formspree response:', res.status, data);

        if (res.ok) {
          contactForm.reset();
          success.style.display = 'block';
          btnText.textContent = 'Sent!';
        } else {
          console.error('Formspree error:', data);
          error.style.display = 'block';
          btnText.textContent = 'Send Message';
          btnIcon.style.display = 'inline';
        }
      } catch (err) {
        console.error('Fetch error:', err);
        error.style.display = 'block';
        btnText.textContent = 'Send Message';
        btnIcon.style.display = 'inline';
      } finally {
        btn.disabled = false;
        setTimeout(() => {
          btnText.textContent = 'Send Message';
          btnIcon.style.display = 'inline';
          success.style.display = 'none';
          error.style.display   = 'none';
        }, 4000);
      }
    });
  }
});
