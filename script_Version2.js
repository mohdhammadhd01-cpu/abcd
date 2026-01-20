// Simple interactivity: mobile nav toggle, contact form mailto fallback, year auto-fill, gallery lightbox.
document.addEventListener('DOMContentLoaded', function(){
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav toggle for small screens
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle && navToggle.addEventListener('click', () => {
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
  });

  // Contact form - demo: opens mail client with form data
  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', function(e){
    e.preventDefault();
    const f = new FormData(form);
    const subject = encodeURIComponent('Contact Form: ' + (f.get('name') || ''));
    const body = encodeURIComponent('Name: ' + f.get('name') + '\nEmail: ' + f.get('email') + '\n\nMessage:\n' + f.get('message'));
    window.location.href = `mailto:info@example.com?subject=${subject}&body=${body}`;
  });

  // Lightbox for gallery items (basic)
  document.querySelectorAll('.gallery-item').forEach(img => {
    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = 0;
      overlay.style.background = 'rgba(0,0,0,0.8)';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.zIndex = 9999;

      const large = document.createElement('img');
      large.src = img.src;
      large.style.maxWidth = '90%';
      large.style.maxHeight = '90%';
      large.style.borderRadius = '8px';
      overlay.appendChild(large);

      overlay.addEventListener('click', () => document.body.removeChild(overlay));
      document.body.appendChild(overlay);
    });
  });
});