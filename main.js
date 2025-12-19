document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header Logic with Glassmorphism transition
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('py-2', 'shadow-lg', 'bg-negro-tinta/95');
            header.classList.remove('py-4', 'bg-transparent');
        } else {
            header.classList.add('py-4');
            header.classList.remove('py-2', 'shadow-lg');
            // Keep background somewhat visible or transparent depending on design preference
            // For this design, let's keep it consistent or make it slightly more transparent at top if desired
            // But for readability over hero image, keeping it dark is safer.
        }
    });

    // Menu Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Reset all buttons
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-oro-antiguo', 'text-negro-tinta');
                b.classList.add('text-gray-400');
            });

            // Activate clicked button
            btn.classList.remove('text-gray-400');
            btn.classList.add('active', 'bg-oro-antiguo', 'text-negro-tinta');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                // Reset animation
                item.style.animation = 'none';
                item.offsetHeight; /* trigger reflow */
                item.style.animation = null;

                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                    // Add a small delay based on index for staggering effect could be complex here, 
                    // so we just use a simple fade in class if we had one, or rely on CSS transitions.
                    // Let's add a simple fade-in effect class
                    item.classList.add('animate-fade-in');
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('animate-fade-in');
                }
            });
        });
    });

    // Form Submission Handling
    const form = document.getElementById('reservation-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;

        btn.innerText = 'ENVIANDO...';
        btn.disabled = true;
        btn.classList.add('opacity-75', 'cursor-not-allowed');

        setTimeout(() => {
            alert('¡Reserva Solicitada! Nos pondremos en contacto contigo para confirmar.');
            form.reset();
            btn.innerText = originalText;
            btn.disabled = false;
            btn.classList.remove('opacity-75', 'cursor-not-allowed');
        }, 1500);
    });
});
