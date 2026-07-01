(function () {
  document.querySelectorAll('.marquee').forEach((root) => {
    const track = root.querySelector('.marquee__track');
    if (!track || track.dataset.cloned) return;
    track.dataset.cloned = '1';
    track.innerHTML += track.innerHTML;
  });
})();
