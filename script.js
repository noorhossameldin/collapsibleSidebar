const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-btn');

toggleBtn.addEventListener('click', () => {
  // For desktop
  if (window.innerWidth > 768) {
    sidebar.classList.toggle('collapsed');
  } 
  // For mobile
  else {
    sidebar.classList.toggle('show');
  }
});
