document.addEventListener('DOMContentLoaded', () => {
    // Modal logic for policies
    const triggers = document.querySelectorAll('.modal-trigger');
    const closeBtns = document.querySelectorAll('.close-btn');
    const overlay = document.getElementById('modal-overlay');

    function openModal(modalId) {
        const modal = document.querySelector(modalId);
        if (modal) {
            modal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    function closeModal() {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModal = trigger.getAttribute('href');
            openModal(targetModal);
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    if (overlay) {
        overlay.addEventListener('click', closeModal);
    }

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Save UTM and URL parameters to append to the CTA link automatically
    const ctaBtn = document.getElementById('cta-btn');
    const urlParams = new URLSearchParams(window.location.search);
    
    // Add parameters from the presell to the target URL
    if (ctaBtn && urlParams.toString().length > 0) {
        let href = ctaBtn.getAttribute('href');
        const separator = href.includes('?') ? '&' : '?';
        ctaBtn.setAttribute('href', href + separator + urlParams.toString());
    }
});
