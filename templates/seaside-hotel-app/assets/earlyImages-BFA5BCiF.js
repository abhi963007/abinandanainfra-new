var e = `img[data-webild-media][loading="lazy"]`,
  t = `150% 0px`,
  n = 3,
  r = 8e3,
  i = `video[data-webild-media][preload="none"]`,
  a = null,
  o = null,
  s = !1,
  c = !1,
  l = (e) => {
    (a?.unobserve(e), e.loading === `lazy` && (e.loading = `eager`));
  },
  u = (e) => {
    typeof window.requestIdleCallback == `function`
      ? window.requestIdleCallback(e, { timeout: 2e3 })
      : setTimeout(e, 200);
  },
  d = (e) =>
    Promise.race([
      Promise.allSettled(e.map((e) => e.decode())),
      new Promise((e) => window.setTimeout(e, r)),
    ]),
  f = () => {
    let t = Array.from(document.querySelectorAll(e)).slice(0, n);
    if (!t.length) {
      c = !1;
      return;
    }
    for (let e of t)
      (e.fetchPriority !== `high` && (e.fetchPriority = `low`), l(e));
    d(t).then(() => u(f));
  },
  p = () => {
    if (c) return;
    c = !0;
    let e = () => {
      d(
        Array.from(
          document.querySelectorAll(`img[fetchpriority="high"]`),
        ).filter((e) => !e.complete),
      ).then(() => u(f));
    };
    document.readyState === `complete`
      ? u(e)
      : window.addEventListener(`load`, () => u(e), { once: !0 });
  },
  m = () => {
    ((s = !1),
      (a ??= new IntersectionObserver(
        (e) => {
          for (let t of e) t.isIntersecting && l(t.target);
        },
        { rootMargin: t },
      )),
      a.disconnect(),
      (o ??= new IntersectionObserver((e) => {
        for (let t of e) {
          let e = t.target;
          t.isIntersecting ? e.play().catch(() => {}) : e.pause();
        }
      })),
      o.disconnect(),
      document.querySelectorAll(i).forEach((e) => o?.observe(e)));
    let n = document.querySelectorAll(e);
    (n.forEach((e) => a?.observe(e)), n.length && p());
  },
  h = () => {
    s ||
      typeof IntersectionObserver > `u` ||
      ((s = !0), window.requestAnimationFrame(m));
  };
export { h as t };
