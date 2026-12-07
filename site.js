// apparition douce au défilement
document.documentElement.classList.add('js');
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// photos en pop-up : clic sur une image de projet -> agrandie dans la page
const box = document.createElement('dialog');
box.className = 'lightbox';
box.innerHTML = '<button type="button" class="lb-close" aria-label="Fermer">&times;</button><img alt=""><p class="lb-cap"></p>';
document.body.appendChild(box);
const big = box.querySelector('img'), cap = box.querySelector('.lb-cap');
document.querySelectorAll('.gallery img, .project-media img, .zoomable').forEach(img => {
  img.tabIndex = 0;
  img.setAttribute('role', 'button');
  const open = () => {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    cap.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent.replace(/\s*\(cliquer pour agrandir\)/, '') || img.alt;
    box.showModal();
  };
  img.addEventListener('click', open);
  img.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open()));
});
box.querySelector('.lb-close').addEventListener('click', () => box.close());
box.addEventListener('click', e => e.target === box && box.close()); // clic hors de l'image
