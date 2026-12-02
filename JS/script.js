/* SAM-KEM interactions */
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const topButton = document.getElementById('topBtn');
  const updateScrollUI = () => {
    const moved = window.scrollY > 40;
    if (navbar) navbar.classList.toggle('scrolled', moved);
    if (topButton) topButton.style.display = window.scrollY > 450 ? 'grid' : 'none';
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  if (topButton) {
    topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
});