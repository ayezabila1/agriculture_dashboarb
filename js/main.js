// main.js

(function () {
  var sidebar = document.getElementById('sidebar');
  var toggleBtn = document.getElementById('sidebarToggle');

  if (!sidebar || !toggleBtn) return;

  // Toggle sidebar
  toggleBtn.addEventListener('click', function () {
    sidebar.classList.toggle('active');
  });

  // Close sidebar when clicking outside (mobile)
  document.addEventListener('click', function (event) {
    if (window.innerWidth <= 992) {
      if (!sidebar.contains(event.target) && !toggleBtn.contains(event.target)) {
        sidebar.classList.remove('active');
      }
    }
  });
})();

