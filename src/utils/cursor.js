export function initCursor() {
  const cursor = document.getElementById('custom-cursor');
  
  if (!cursor || matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover states for links and buttons
  const addHoverEffects = () => {
    const interactables = document.querySelectorAll('a, button, .interactive');
    interactables.forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });
  };

  // Run on mount
  addHoverEffects();

  // Re-run if DOM changes (like React suspense resolving)
  const observer = new MutationObserver(() => {
    addHoverEffects();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // Animation loop with spring physics
  const loop = () => {
    // Lerp (Linear interpolation) for smooth trailing effect
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    requestAnimationFrame(loop);
  };
  
  loop();
}
