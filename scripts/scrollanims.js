// Step 1: Define the observer callback
const observerOptions = {
  root: null, // Use the viewport as the root
  rootMargin: '0px', // No margin around the root
	threshold: 1 // Trigger when 100% of the target is visible
};
 
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is visible: add animation class
      entry.target.querySelector('img').classList.add('animate-in');
	  entry.target.querySelector('p').classList.add('visible');
    } else {
    	entry.target.querySelector('img').classList.remove('animate-in');
		entry.target.querySelector('p').classList.remove('visible');
    }
  });
}, observerOptions);
 
// Step 2: Observe all elements with class 'img_div'
document.querySelectorAll('.img_div').forEach(element => {
  observer.observe(element);
});