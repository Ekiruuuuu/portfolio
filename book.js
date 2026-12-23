<<<<<<< HEAD
document.addEventListener("click", (event) => {
  const link = event.target instanceof Element
    ? event.target.closest("a[data-book-link]")
    : null;

  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.target === "_blank" ||
    link.hasAttribute("download")
  ) {
    return;
  }

  const destination = new URL(link.href, window.location.href);
  if (
    destination.origin !== window.location.origin ||
    destination.pathname === window.location.pathname
  ) {
    return;
  }

  event.preventDefault();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.location.assign(destination.href);
    return;
  }

  if (document.body.classList.contains("is-turning")) {
    return;
  }

  document.body.classList.add("is-turning");
  window.setTimeout(() => window.location.assign(destination.href), 460);
});
=======
document.addEventListener("click", (event) => {
  const link = event.target instanceof Element
    ? event.target.closest("a[data-book-link]")
    : null;

  if (
    !link ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.target === "_blank" ||
    link.hasAttribute("download")
  ) {
    return;
  }

  const destination = new URL(link.href, window.location.href);
  if (
    destination.origin !== window.location.origin ||
    destination.pathname === window.location.pathname
  ) {
    return;
  }

  event.preventDefault();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.location.assign(destination.href);
    return;
  }

  if (document.body.classList.contains("is-turning")) {
    return;
  }

  document.body.classList.add("is-turning");
  window.setTimeout(() => window.location.assign(destination.href), 460);
});
>>>>>>> 181c59db216987f42765e9389851f20b8867890e
