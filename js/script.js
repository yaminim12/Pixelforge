const page = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const contactForm = document.getElementById('contact-form');
const sliderTrack = document.getElementById('slider-track');
const slides = sliderTrack ? Array.from(sliderTrack.querySelectorAll('.slide')) : [];
const prevButton = document.getElementById('slider-prev');
const nextButton = document.getElementById('slider-next');
let activeSlide = 0;
let sliderTimer;

const setTheme = (theme) => {
  page.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
  }
  window.localStorage.setItem('portfolio-theme', theme);
};

const initTheme = () => {
  const storedTheme = window.localStorage.getItem('portfolio-theme');
  if (storedTheme) {
    setTheme(storedTheme);
  } else {
    setTheme('dark');
  }
};

const canUseSlider = () => sliderTrack && slides.length > 0;

const updateSlider = () => {
  if (!canUseSlider()) return;
  sliderTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
};

const nextSlide = () => {
  if (!canUseSlider()) return;
  activeSlide = (activeSlide + 1) % slides.length;
  updateSlider();
};

const prevSlide = () => {
  if (!canUseSlider()) return;
  activeSlide = (activeSlide - 1 + slides.length) % slides.length;
  updateSlider();
};

const startSlider = () => {
  if (!canUseSlider()) return;
  sliderTimer = setInterval(nextSlide, 4500);
};

const stopSlider = () => {
  if (sliderTimer) {
    clearInterval(sliderTimer);
  }
};

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const showFormFeedback = (message, variant = 'success') => {
  const feedback = document.getElementById('form-feedback');
  if (!feedback) return;
  feedback.textContent = message;
  feedback.classList.remove('success', 'error');
  feedback.classList.add('visible', variant);
};

const hideFormFeedback = () => {
  const feedback = document.getElementById('form-feedback');
  if (!feedback) return;
  feedback.classList.remove('visible', 'success', 'error');
  feedback.textContent = '';
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  if (!contactForm) return;

  hideFormFeedback();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const projectTitle = contactForm.projectTitle.value.trim();
  const projectType = contactForm.projectType.value;
  const description = contactForm.description.value.trim();
  const contactMethod = contactForm.querySelector('input[name="contactMethod"]:checked');
  const errors = [];

  if (!name) {
    errors.push('Full name is required.');
  } else if (name.length < 6) {
    errors.push('Please enter your full name (at least 6 characters).');
  }

  if (!email) {
    errors.push('Email address is required.');
  } else if (!validateEmail(email)) {
    errors.push('Please enter a valid email address.');
  }

  if (!projectTitle) {
    errors.push('Project title is required.');
  }

  if (!projectType) {
    errors.push('Please select a project type.');
  }

  if (!description) {
    errors.push('Project description is required.');
  } else if (description.length < 20) {
    errors.push('Please provide a more detailed project description (at least 20 characters).');
  }

  if (!contactMethod) {
    errors.push('Please choose your preferred contact method.');
  }

  if (errors.length > 0) {
    showFormFeedback(errors.join(' '), 'error');
    return;
  }

  showFormFeedback('Project request sent successfully! I will review your details and get back to you soon.', 'success');
  contactForm.reset();
};

const handleScrollReveal = () => {
  const revealElements = document.querySelectorAll('.fade-up');
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      element.classList.add('visible');
    }
  });
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (prevButton && nextButton) {
  prevButton.addEventListener('click', () => {
    stopSlider();
    prevSlide();
    startSlider();
  });

  nextButton.addEventListener('click', () => {
    stopSlider();
    nextSlide();
    startSlider();
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);
}

window.addEventListener('scroll', handleScrollReveal);
window.addEventListener('load', () => {
  initTheme();
  handleScrollReveal();
  startSlider();
});
