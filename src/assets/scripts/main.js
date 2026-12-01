import * as bootstrap from 'bootstrap';
import ScrollReveal from "scrollreveal";



/**
 * Write any other JavaScript below
 */

+(function () {
  const university = "UOC";
  console.log(`Hello, ${university}!`);
})();


const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const speakerCards = document.querySelectorAll(".speaker-card");

if (!prefersReducedMotion && speakerCards.length > 0) {
  ScrollReveal().reveal(".speaker-card", {
    origin: "bottom",
    distance: "24px",
    duration: 600,
    interval: 140,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    cleanup: true,
  });
}