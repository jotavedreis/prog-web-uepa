/**
 * ASCII Campfire Integration
 * Handles initialization and optional interactions for the ascii-magic.com campfire animation
 *
 * The ascii-magic library auto-initializes <ascii-art> elements when loaded as a module.
 * This file provides additional utilities if needed.
 */

// Check if reduced motion is preferred
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Observe campfire elements for intersection (performance optimization)
const campfireElements = document.querySelectorAll('ascii-art[piece="campfire-under-stars"]');

if (campfireElements.length > 0 && !prefersReducedMotion) {
    // Create intersection observer to pause animation when not visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const asciiArt = entry.target;
            if (entry.isIntersecting) {
                // Element is visible - ensure it's playing
                asciiArt.style.animationPlayState = 'running';
            } else {
                // Element is not visible - pause to save resources
                asciiArt.style.animationPlayState = 'paused';
            }
        });
    }, {
        rootMargin: '100px',
        threshold: 0.1
    });

    campfireElements.forEach(el => observer.observe(el));
}

// Export for potential future use
export const asciiCampfire = {
    elements: campfireElements,
    prefersReducedMotion
};