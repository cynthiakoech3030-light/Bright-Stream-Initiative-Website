// Keep the footer year current
document.getElementById('year').textContent = new Date().getFullYear();

const photos = document.querySelectorAll('.photo');

if ('IntersectionObserver' in window) {
  const photoObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  photos.forEach(photo => {
    photo.classList.add('photo-reveal');
    photoObserver.observe(photo);
  });
} else {
  photos.forEach(photo => photo.classList.add('is-visible'));
}