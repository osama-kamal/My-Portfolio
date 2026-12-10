// Scroll an in-page section into view with the fixed header taken into account.
// A section can name the element the reader should land on by putting
// data-scroll-anchor on it (the freelance section uses its heading), so the
// section's own top padding does not eat the screen above it.
export const scrollToAnchor = (id) => {
  const target = document.getElementById(id);
  if (!target) return false;

  const header = document.getElementById('main-header');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const anchor = target.querySelector('[data-scroll-anchor]') || target;
  const top = anchor.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
  return true;
};

export default scrollToAnchor;
