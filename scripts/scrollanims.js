// Step 1: Define the observer callback
const observerOptions = {
  root: null, // Use the viewport as the root
  rootMargin: '0px', // No margin around the root
  threshold: 0.1 // Trigger when 10% of the target is visible
};
 
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is visible: add animation class
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target); // Stop observing after animation
    } else {
    	entry.target.classList.remove('animate-in');
    }
  });
}, observerOptions);
 
// Step 2: Observe all elements with class 'animate-on-scroll'
document.querySelectorAll('.gallery').forEach(element => {
  observer.observe(element);
});