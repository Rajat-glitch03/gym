/*
  FORGE ATHLETICS — editable demo website
  Update the configuration below before publishing for a real gym.
*/
const SITE_CONFIG = {
  gymName: "Forge Athletics",
  whatsappNumber: "", // International format, digits only. Example: 919876543210
  phoneDisplay: "Add your gym number",
  phoneLink: "",       // Example: +919876543210
  email: "Add your gym email",
  address: "Your area, Your city",
  mapUrl: "",           // Paste the gym's Google Maps share link
  formEndpoint: "",   // Optional POST endpoint for a form service or your backend
  socialLinks: {
    instagram: "",
    facebook: "",
    youtube: ""
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Mobile navigation: close after selecting a section and keep accessibility state in sync.
const menuToggle = $('.menu-toggle');
const mainNav = $('#main-nav');
function closeMenu() {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}
menuToggle.addEventListener('click', () => {
  const opening = !mainNav.classList.contains('open');
  mainNav.classList.toggle('open', opening);
  menuToggle.setAttribute('aria-expanded', String(opening));
  menuToggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', opening);
});
$$('a[href^="#"]', mainNav).forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); });

// Header state, back-to-top button, and active section navigation.
const header = $('.site-header');
const backToTop = $('#back-to-top');
const navLinks = $$('.main-nav a');
const navSections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 30);
  backToTop.classList.toggle('visible', y > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  navSections.forEach(section => sectionObserver.observe(section));
}

// Scroll-in effects. Content remains visible if IntersectionObserver is unavailable.
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Animated count-up statistics.
const counters = $$('[data-count]');
function animateCounter(element) {
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';
  const duration = 1300;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = `${Math.round(target * eased).toLocaleString('en-IN')}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(counter => counterObserver.observe(counter));
} else {
  counters.forEach(counter => { counter.textContent = `${counter.dataset.count}${counter.dataset.suffix || ''}`; });
}

// Membership buttons preselect the matching plan in the enquiry form.
$$('.choose-plan').forEach(button => {
  button.addEventListener('click', () => {
    const plan = button.dataset.plan;
    const interest = $('#interest');
    const matchingOption = [...interest.options].find(option => option.text.toLowerCase().includes(plan.toLowerCase()));
    if (matchingOption) interest.value = matchingOption.value;
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => $('#full-name').focus({ preventScroll: true }), 550);
  });
});

// Testimonial slider — demo quotes, replace with genuine member reviews and permission.
const testimonials = [
  { quote: 'The best part is having a place where I can focus on my own progress and still feel part of a community.', name: 'MEMBER NAME', detail: 'COMMUNITY MEMBER · SAMPLE REVIEW' },
  { quote: 'The coaching helped me feel more confident with my routine. I can ask questions and keep learning at my own pace.', name: 'MEMBER NAME', detail: 'MEMBER STORY · SAMPLE REVIEW' },
  { quote: 'I like the energy here. It makes showing up feel easier, even on the days when motivation is low.', name: 'MEMBER NAME', detail: 'COMMUNITY MEMBER · SAMPLE REVIEW' }
];
let testimonialIndex = 0;
function showTestimonial(index) {
  testimonialIndex = (index + testimonials.length) % testimonials.length;
  const item = testimonials[testimonialIndex];
  $('#testimonial-quote').textContent = item.quote;
  $('#testimonial-name').textContent = item.name;
  $('#testimonial-detail').textContent = item.detail;
  $$('.testimonial-dots .dot').forEach((dot, i) => dot.classList.toggle('active', i === testimonialIndex));
}
$('#testimonial-prev').addEventListener('click', () => showTestimonial(testimonialIndex - 1));
$('#testimonial-next').addEventListener('click', () => showTestimonial(testimonialIndex + 1));
$$('.testimonial-dots .dot').forEach((dot, i) => dot.addEventListener('click', () => showTestimonial(i)));

// Gallery lightbox. Escape and backdrop click both close it.
const lightbox = $('#lightbox');
const lightboxImage = $('#lightbox-image');
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.full;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('.lightbox-close').focus();
}));
$('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeLightbox(); closeMenu(); } });

// FAQ: allow one answer open at a time for a tidy mobile experience.
$$('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => {
  if (!detail.open) return;
  $$('.faq-list details').forEach(other => { if (other !== detail) other.open = false; });
}));

// Configure the visit date to start from today.
const visitDate = $('#visit-date');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
visitDate.min = localToday;

// Small toast feedback for actions that need business configuration.
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 4200);
}

// Enquiry form: validates, then posts to a configured endpoint. Without one, it stores
// a demo copy in this browser only and says so explicitly (no lead is sent to the gym).
const enquiryForm = $('#enquiry-form');
const formFeedback = $('#form-feedback');
enquiryForm.addEventListener('submit', async event => {
  event.preventDefault();
  formFeedback.className = 'form-feedback';
  if (!enquiryForm.reportValidity()) {
    formFeedback.textContent = 'Please complete the required fields so the team can contact you.';
    formFeedback.classList.add('error');
    return;
  }
  const data = Object.fromEntries(new FormData(enquiryForm).entries());
  data.submittedAt = new Date().toISOString();
  const submitButton = $('.form-submit', enquiryForm);
  submitButton.disabled = true;
  submitButton.innerHTML = 'SENDING…';
  try {
    if (SITE_CONFIG.formEndpoint.trim()) {
      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
      formFeedback.textContent = 'Thanks — your enquiry has been sent. The team will be in touch.';
      formFeedback.classList.add('success');
      enquiryForm.reset();
    } else {
      const saved = JSON.parse(localStorage.getItem('forgeDemoEnquiries') || '[]');
      saved.push(data);
      localStorage.setItem('forgeDemoEnquiries', JSON.stringify(saved.slice(-20)));
      formFeedback.textContent = 'Demo mode: this enquiry is saved only in this browser. Add a form endpoint in script.js to receive real enquiries.';
      formFeedback.classList.add('success');
      showToast('Demo enquiry saved in this browser only. Connect a form endpoint before publishing.');
      enquiryForm.reset();
    }
  } catch (error) {
    console.error('Enquiry submission failed:', error);
    formFeedback.textContent = 'Sorry, the enquiry could not be sent. Please try again or contact the gym directly.';
    formFeedback.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'SEND MY ENQUIRY <span>↗</span>';
  }
});

// Optional WhatsApp button. Set an international-format number in SITE_CONFIG first.
$('#floating-contact').addEventListener('click', event => {
  if (!SITE_CONFIG.whatsappNumber.trim()) {
    event.preventDefault();
    showToast('Add the gym WhatsApp number in script.js to activate direct chat.');
    return;
  }
  event.preventDefault();
  const message = encodeURIComponent(`Hi ${SITE_CONFIG.gymName}, I would like to know more about memberships and a trial visit.`);
  window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
});

// Social links are safe placeholders until the gym's real profiles are supplied.
$$('[data-social]').forEach(link => {
  const key = link.dataset.social;
  const url = SITE_CONFIG.socialLinks[key];
  if (url) link.href = url;
  else link.addEventListener('click', event => {
    event.preventDefault();
    showToast(`Add the gym's ${key} profile link in script.js.`);
  });
});

// Business contact placeholders: keep all these details in one place for easy client customisation.
const phoneElement = $('.config-phone');
const emailElement = $('.config-email');
const addressElement = $('.config-address');
const mapElement = $('.config-map');
if (phoneElement) {
  phoneElement.textContent = SITE_CONFIG.phoneDisplay;
  if (SITE_CONFIG.phoneLink.trim()) phoneElement.href = `tel:${SITE_CONFIG.phoneLink}`;
  else phoneElement.addEventListener('click', event => { event.preventDefault(); showToast('Add the gym phone number in script.js.'); });
}
if (emailElement) {
  emailElement.textContent = SITE_CONFIG.email;
  if (SITE_CONFIG.email.includes('@')) emailElement.href = `mailto:${SITE_CONFIG.email}`;
  else emailElement.addEventListener('click', event => { event.preventDefault(); showToast('Add the gym email address in script.js.'); });
}
if (addressElement) addressElement.textContent = SITE_CONFIG.address;
if (mapElement) {
  if (SITE_CONFIG.mapUrl.trim()) { mapElement.href = SITE_CONFIG.mapUrl; mapElement.target = '_blank'; mapElement.rel = 'noopener noreferrer'; }
  else mapElement.addEventListener('click', event => { event.preventDefault(); showToast('Add the gym Google Maps link in script.js.'); });
}

$('#current-year').textContent = new Date().getFullYear();
