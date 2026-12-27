const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');

document.getElementById('production-gallery').addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    lightboxImg.src = link.href;
    lightboxImg.alt = link.querySelector('img').alt;
    lightbox.showModal();
});
lightbox.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('close', () => lightboxImg.removeAttribute('src'));
