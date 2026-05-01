// script.js
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('section').forEach((s) => observer.observe(s));
  } else {
    // Fallback: show everything immediately
    document.querySelectorAll('section').forEach((s) => s.classList.add('is-visible'));
  }

  // Button handlers
  const addToCart = document.querySelector('[data-action="add-to-cart"]');
  const joinWaitlist = document.querySelector('[data-action="join-waitlist"]');
  const exploreDrops = document.querySelector('[data-action="explore-drops"]');

  // TODO: Wire to real cart endpoint
  if (addToCart) addToCart.addEventListener('click', () => console.log('Add to cart clicked'));
  // TODO: Open waitlist modal / submit email
  if (joinWaitlist) joinWaitlist.addEventListener('click', () => console.log('Join waitlist clicked'));
  // TODO: Navigate to /collections/found-drops
  if (exploreDrops) exploreDrops.addEventListener('click', () => console.log('Explore drops clicked'));
})();
