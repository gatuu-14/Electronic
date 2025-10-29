// ================================
// ELECTROSHOP INTERACTIONS
// ================================

// Animate navbar on scroll
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Alert for "Add to Cart" button (for demo)
document.addEventListener('DOMContentLoaded', function () {
  const addToCartButtons = document.querySelectorAll('.btn-success');
  addToCartButtons.forEach((btn) => {
    btn.addEventListener('click', function () {
      alert('✅ Product added to your cart!');
    });
  });
});
