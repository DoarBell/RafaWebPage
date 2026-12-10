document.addEventListener('DOMContentLoaded', function() {
    const section = document.querySelector('.reveal-section');
    const text    = document.querySelector('.reveal-text h1');

    function updateReveal() {
      const rect = section.getBoundingClientRect();
      const scrollableHeight = rect.height - window.innerHeight;
      let progress = -rect.top / scrollableHeight;

      progress = Math.min(1, Math.max(0, progress));

      text.style.opacity   = progress;
      text.style.transform = `translateY(${40 * (1 - progress)}px)`;
      text.style.filter    = `blur(${8 * (1 - progress)}px)`;
    }

    window.addEventListener('scroll', updateReveal, { passive: true });
    window.addEventListener('resize', updateReveal);
    updateReveal(); 
});