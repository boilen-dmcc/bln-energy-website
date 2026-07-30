/* ==========================================================================
   BLN Energy — Shared nav & footer partials
   Injected via vanilla JS so every page stays in sync from one place.
   All pages live at the site root, so plain relative paths ("index.html",
   "css/style.css") work identically from every page — no base-path logic
   needed.
   ========================================================================== */

(function () {
  var NAV_HTML =
    '<div class="nav-inner">' +
    '<a href="index.html" class="nav-logo"><img src="images/assets/logo.png" alt="BLN Energy" /></a>' +
    '<nav class="nav-links" id="navLinks">' +
    '<a href="index.html" class="nav-link" data-page="index">Home</a>' +
    '<a href="about.html" class="nav-link" data-page="about">About</a>' +
    '<a href="services.html" class="nav-link" data-page="services">Services</a>' +
    '<a href="industries.html" class="nav-link" data-page="industries">Industries</a>' +
    '<a href="projects.html" class="nav-link" data-page="projects">Projects</a>' +
    '<a href="careers.html" class="nav-link" data-page="careers">Careers</a>' +
    '<a href="contact.html" class="nav-link" data-page="contact">Contact</a>' +
    '<a href="contact.html" class="btn btn-red btn-sm nav-cta">Get in Touch</a>' +
    "</nav>" +
    '<button class="nav-toggle" id="navToggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>' +
    "</div>";

  var FOOTER_HTML =
    '<div class="container">' +
    '<div class="footer-grid">' +
    '<div class="footer-col">' +
    '<div class="footer-logo"><img src="images/assets/logo.png" alt="BLN Energy" /></div>' +
    "<p>BLN Energy delivers Engineering, Procurement and Construction Management solutions across Oil &amp; Gas, Energy and Industrial Infrastructure with world-class project execution.</p>" +
    '<div class="footer-social">' +
    '<a href="#" aria-label="LinkedIn"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.5V23H.24V8.25zM8.5 8.25h4.31v2.02h.06c.6-1.13 2.06-2.33 4.24-2.33 4.54 0 5.38 2.99 5.38 6.87V23h-4.5v-6.67c0-1.59-.03-3.64-2.22-3.64-2.22 0-2.56 1.73-2.56 3.52V23H8.5V8.25z"/></svg></a>' +
    '<a href="#" aria-label="X / Twitter"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 1.6h3.4l-7.4 8.5 8.7 11.5h-6.8l-5.3-7-6.1 7H1.9l7.9-9L1.5 1.6h7l4.8 6.4 5.6-6.4zm-1.2 18h1.9L6.4 3.5H4.3L17.7 19.6z"/></svg></a>' +
    '<a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>' +
    "</div>" +
    "</div>" +
    '<div class="footer-col">' +
    "<h4>Quick Links</h4>" +
    "<ul>" +
    '<li><a href="about.html">About Us</a></li>' +
    '<li><a href="services.html">Services</a></li>' +
    '<li><a href="industries.html">Industries</a></li>' +
    '<li><a href="projects.html">Projects</a></li>' +
    '<li><a href="careers.html">Careers</a></li>' +
    '<li><a href="contact.html">Contact</a></li>' +
    "</ul>" +
    "</div>" +
    '<div class="footer-col">' +
    "<h4>Services</h4>" +
    "<ul>" +
    '<li><a href="services.html#engineering">Engineering</a></li>' +
    '<li><a href="services.html#procurement">Procurement</a></li>' +
    '<li><a href="services.html#construction-management">Construction Management</a></li>' +
    '<li><a href="services.html#project-management">Project Management</a></li>' +
    '<li><a href="services.html#commissioning">Commissioning</a></li>' +
    "</ul>" +
    "</div>" +
    '<div class="footer-col">' +
    "<h4>Head Office</h4>" +
    '<ul class="footer-contact">' +
    '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Office 2703, Al Hind Tower, Al Khan, Sharjah, UAE</span></li>' +
    '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 013.11 4.18 2 2 0 015.1 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L9.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg><span><a href="tel:+97167158280">+971 6 715 8280</a></span></li>' +
    '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><polyline points="22 6 12 13 2 6"/></svg><span><a href="mailto:info@blnenergy.com">info@blnenergy.com</a></span></li>' +
    '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20 15.3 15.3 0 010-20z"/></svg><span><a href="https://www.blnenergy.com" target="_blank" rel="noopener">www.blnenergy.com</a></span></li>' +
    "</ul>" +
    '<h4 style="margin-top:26px;">Newsletter</h4>' +
    '<form class="newsletter-form" data-static-form data-subject="Newsletter Signup" onsubmit="return true;">' +
    '<input type="email" name="email" placeholder="Your email address" required />' +
    '<button type="submit" aria-label="Subscribe"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button>' +
    "</form>" +
    "</div>" +
    "</div>" +
    '<div class="footer-bottom">' +
    '<span>&copy; <span data-year></span> BLN Energy. All rights reserved.</span>' +
    '<span><a href="privacy.html">Privacy Policy</a><a href="contact.html">Contact</a></span>' +
    "</div>" +
    "</div>";

  var navEl = document.getElementById("navbar-include");
  if (navEl) navEl.innerHTML = NAV_HTML;

  var footerEl = document.getElementById("footer-include");
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;
})();
