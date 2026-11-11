document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link-custom');
  const sections = document.querySelectorAll('.page-section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');

      // Masquer toutes les sections
      sections.forEach(sec => sec.classList.add('d-none'));

      // Afficher uniquement la section cible
      const activeSection = document.getElementById(targetId);
      if (activeSection) {
        activeSection.classList.remove('d-none');
      }

      // Mettre à jour l'état actif dans la navbar
      navLinks.forEach(l => l.classList.remove('active'));
      if (link.classList.contains('nav-link')) {
        link.classList.add('active');
      }
    });
  });
});