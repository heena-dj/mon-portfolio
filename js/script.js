document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link-custom');
  const sections = document.querySelectorAll('.page-section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');

      // Masquer toutes les sections
      sections.forEach(sec => sec.classList.add('d-none'));

      // Afficher la section cible
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.remove('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Mettre à jour l'état actif dans le menu du haut
      navLinks.forEach(l => l.classList.remove('active'));
      // Active tous les liens qui pointent vers ce même target
      navLinks.forEach(l => {
        if (l.getAttribute('data-target') === targetId) {
          l.classList.add('active');
        }
      });
    });
  });
});