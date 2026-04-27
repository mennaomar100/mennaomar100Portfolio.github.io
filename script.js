// Intersection Observer for fade-in animations
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it's visible
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Copy Email functionality
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const emailText = document.getElementById('emailText').innerText;
    const tooltip = copyEmailBtn.querySelector('.tooltip');

    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailText);
            tooltip.innerText = 'Copied!';
            copyEmailBtn.classList.add('copied');
            
            setTimeout(() => {
                tooltip.innerText = 'Copy';
                copyEmailBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
            tooltip.innerText = 'Failed';
        }
    });
});
