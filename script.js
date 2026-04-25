document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll suave
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    for (const link of scrollLinks) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('href');
            if (id === "#") return;
            const target = document.querySelector(id);
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // 2. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const icon = otherItem.querySelector('i');
                if(icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });

            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('i');
                if(icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            }
        });
    });

    // 3. Animações com Scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // 4. Timer de Escassez
    const timerElement = document.getElementById('countdown');
    if(timerElement) {
        // Define o tempo fixo (ex: 2 horas e 15 minutos a partir do carregamento)
        // Isso cria escassez para todo visitante.
        let timeInSeconds = (2 * 60 * 60) + (14 * 60) + 59; // 2h 14m 59s

        const updateTimer = () => {
            const hours = Math.floor(timeInSeconds / 3600);
            const minutes = Math.floor((timeInSeconds % 3600) / 60);
            const seconds = timeInSeconds % 60;

            const hDisplay = hours < 10 ? "0" + hours : hours;
            const mDisplay = minutes < 10 ? "0" + minutes : minutes;
            const sDisplay = seconds < 10 ? "0" + seconds : seconds;

            timerElement.innerHTML = `${hDisplay}:${mDisplay}:${sDisplay}`;

            if (timeInSeconds > 0) {
                timeInSeconds--;
            }
        };

        setInterval(updateTimer, 1000);
        updateTimer(); // Initial call
    }
});
