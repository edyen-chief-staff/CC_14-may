// Minimal JS: accordions are native <details>. Buttons for print/scroll.
document.addEventListener('DOMContentLoaded', () => {
  const btnPdf = document.getElementById('btn-pdf');
  if (btnPdf) btnPdf.addEventListener('click', () => window.print());

  const btnProxima = document.getElementById('btn-proxima');
  if (btnProxima) btnProxima.addEventListener('click', () => {
    alert('Se preparará la próxima sesión. Sugerencia: agenda en 3 semanas, con enfoque en estrategia y BMC.');
  });

  // Smooth anchor scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
