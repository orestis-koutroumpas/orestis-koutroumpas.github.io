// Highlight the menu link of the section currently on screen.
// The page works without this file; it only adds the highlight.
(function () {
  const links = document.querySelectorAll('nav a[href^="#"]');
  const linkFor = {};
  links.forEach(a => { linkFor[a.getAttribute('href').slice(1)] = a; });

  const sections = Object.keys(linkFor)
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function setActive(id) {
    links.forEach(a => {
      const on = a === linkFor[id];
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  // A section counts as "current" when it crosses a thin band
  // a little above the middle of the screen.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();
