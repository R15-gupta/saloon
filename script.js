document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle (if added later)
    const navbar = document.querySelector('.navbar');

    // Sticky navbar effect on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Add to Cart Functionality (only for main shop cards, modal has its own inline alert for now)
    const addToCartBtns = document.querySelectorAll('.product-card > .product-info > .btn:not(.details-btn)');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productName = e.target.parentElement.querySelector('h4').innerText;
            alert(`Added ${productName} to your cart successfully!`);
        });
    });

    // Product Details Modal Logic
    const modalOverlay = document.getElementById('productModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const detailsBtns = document.querySelectorAll('.details-btn');
    
    // Elements to update
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDescText = document.getElementById('modalDescText');
    const modalBenefitsText = document.getElementById('modalBenefitsText');

    detailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Find the closest product card parent to grab data
            const productCard = e.target.closest('.product-card');
            
            // Populate modal data
            modalTitle.innerText = productCard.dataset.title;
            modalPrice.innerText = productCard.dataset.price;
            modalImg.src = productCard.dataset.img;
            modalDescText.innerText = productCard.dataset.desc;
            modalBenefitsText.innerText = productCard.dataset.benefits;

            // Show modal
            modalOverlay.classList.remove('hidden');
        });
    });

    // Close modal functions
    const closeModal = () => {
        modalOverlay.classList.add('hidden');
    };

    closeModalBtn.addEventListener('click', closeModal);
    
    // Close if clicking outside the modal panel
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for getting in touch! We will get back to you shortly.');
            contactForm.reset();
        });
    }

    // Scroll reveal animation
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('hidden-section');
        sectionObserver.observe(section);
    });
});
