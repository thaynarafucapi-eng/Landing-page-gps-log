/* Revelação ao rolar: adiciona "visible" uma única vez quando o bloco entra na tela. */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const items = document.querySelectorAll<HTMLElement>('.reveal');

if (!reduceMotion && items.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  // O CSS escondido só vale com esta classe, que é a última coisa a rodar: se algo falhar antes, nada some.
  items.forEach((el) => observer.observe(el));
  document.documentElement.classList.add('js-reveal');
}
