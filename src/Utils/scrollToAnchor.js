// Scroll an in-page section into view with the fixed header taken into account.
// A section can name the element the reader should land on by putting
// data-scroll-anchor on it (the freelance section uses its heading), so the
// section's own top padding does not eat the screen above it.
//
// A single scroll call is not enough on a phone: a tap can end in the middle of
// a gesture, the drawer is still closing, or pictures above the section load
// after it and push it down. So we scroll, then look twice more and correct.
export const scrollToAnchor = (id) => {
  const target = document.getElementById(id);
  if (!target) return false;

  const header = document.getElementById('main-header');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const anchor = target.querySelector('[data-scroll-anchor]') || target;
  const wantedTop = () =>
    Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - headerHeight - 12);

  const from = window.scrollY;
  const to = wantedTop();
  let expected = to;

  window.scrollTo({ top: to, behavior: 'smooth' });
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }

  const settle = () => {
    const actual = window.scrollY;
    const wanted = wantedTop();
    // the reader took over and scrolled somewhere else: leave them alone
    if (Math.abs(actual - expected) > 80) return;
    if (Math.abs(wanted - actual) > 40) {
      expected = wanted;
      window.scrollTo({ top: wanted, behavior: 'auto' });
    }
  };

  // the tap moved nothing at all: the scroll was swallowed, so jump
  const nudge = () => {
    if (Math.abs(window.scrollY - from) > 4) return;
    const wanted = wantedTop();
    if (Math.abs(wanted - from) < 100) return;
    expected = wanted;
    window.scrollTo({ top: wanted, behavior: 'auto' });
  };

  setTimeout(nudge, 450);
  setTimeout(settle, 900);
  setTimeout(settle, 1600);
  return true;
};

export default scrollToAnchor;
