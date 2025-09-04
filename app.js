document.addEventListener('DOMContentLoaded', () => {
  console.log("Ejecutando el sistema");

  // Actualiza año en el footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Resalta la ruta activa en la navegación
  const navLinks = document.querySelectorAll('.main-nav a');
  const current = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
});
