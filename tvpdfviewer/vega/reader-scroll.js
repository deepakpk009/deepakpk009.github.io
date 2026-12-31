// Use vertical remote input to scroll long-form documents on TV browsers.
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

  event.preventDefault();
  const step = Math.round(window.innerHeight * 0.25);
  window.scrollBy(0, event.key === 'ArrowDown' ? step : -step);
});
