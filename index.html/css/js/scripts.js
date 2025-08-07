// Open modal when 'Sign up' is clicked
document.querySelector('a[href="#signup"]').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('signupModal').style.display = 'flex';
});

// Close modal when 'X' is clicked
document.getElementById('closeModal').addEventListener('click', () => {
  document.getElementById('signupModal').style.display = 'none';
});

// Optional: Close modal on outside click
window.addEventListener('click', (e) => {
  const modal = document.getElementById('signupModal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});