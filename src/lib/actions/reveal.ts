export function reveal(node: HTMLElement) {
  node.classList.add('reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-in');
      });
    },
    { threshold: 0.08 }
  );
  io.observe(node);

  const t = setTimeout(() => node.classList.add('is-in'), 600);

  return {
    destroy() {
      io.disconnect();
      clearTimeout(t);
    },
  };
}
