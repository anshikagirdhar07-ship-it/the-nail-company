// ===== The Nail Company - script.js =====

// 1. Mobile menu (hamburger)
var menuBtn = document.getElementById('menuBtn');
var navLinks = document.getElementById('navLinks');

if (menuBtn) {
  menuBtn.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });
}

// 2. Gallery filter buttons
var filterButtons = document.querySelectorAll('.filter-btn');
var galleryImages = document.querySelectorAll('.gallery img');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var category = btn.getAttribute('data-filter');

    filterButtons.forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    galleryImages.forEach(function (img) {
      if (category === 'all' || img.getAttribute('data-category') === category) {
        img.classList.remove('hide');
      } else {
        img.classList.add('hide');
      }
    });
  });
});

// 3. Gallery lightbox (click image to see it bigger)
var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightboxImg');
var closeBtn = document.getElementById('closeLightbox');

galleryImages.forEach(function (img) {
  img.addEventListener('click', function () {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.style.display = 'flex';
  });
});

if (closeBtn) {
  closeBtn.addEventListener('click', function () {
    lightbox.style.display = 'none';
  });
}

if (lightbox) {
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  });
}

// 4. Booking form: sends the details to the salon on WhatsApp
//    (GitHub Pages has no server, so WhatsApp is used instead)
var bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var service = document.getElementById('service').value;
    var date = document.getElementById('date').value;
    var message = document.getElementById('message').value.trim();

    if (name === '' || phone === '') {
      alert('Please enter your name and phone number.');
      return;
    }

    var text = 'Hello The Nail Company! I would like to book an appointment.%0A' +
      'Name: ' + encodeURIComponent(name) + '%0A' +
      'Phone: ' + encodeURIComponent(phone) + '%0A' +
      'Service: ' + encodeURIComponent(service) + '%0A' +
      'Preferred date: ' + encodeURIComponent(date || 'Not selected') + '%0A' +
      'Message: ' + encodeURIComponent(message || '-');

    // WhatsApp number of the salon (country code 91, no + or spaces)
    window.open('https://wa.me/918076964470?text=' + text, '_blank');
  });
}

// 5. Footer year
var yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
