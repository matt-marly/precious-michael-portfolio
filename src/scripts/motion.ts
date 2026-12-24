// All the movement on the site. Nothing here is needed to read a page: with motion off, or no scripts, everything shows.
const root = document.documentElement;
const all = <T extends HTMLElement>(s: string, from: ParentNode = document) => [...from.querySelectorAll<T>(s)];
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const seen = (els: HTMLElement[], run: (e: HTMLElement, order: number) => void, opts: IntersectionObserverInit) => {
  const io = new IntersectionObserver((list) => list.filter((e) => e.isIntersecting).forEach((e, i) => { io.unobserve(e.target); run(e.target as HTMLElement, i); }), opts);
  els.forEach((e) => io.observe(e));
};
(window as any).moving = true;
const bar = document.querySelector<HTMLElement>('.bar')!;
const nav = document.getElementById('nav')!;
const move = root.classList.contains('move');

if (move) {
  // Pictures: a solid block first, then slats that shrink away from the top down.
  seen(all('.strips'), (el) => {
    const n = Math.round(clamp(el.clientHeight / 36, 7, 18)), slats = document.createElement('span');
    slats.className = 'slats'; slats.setAttribute('aria-hidden', 'true');
    slats.innerHTML = Array.from({ length: n }, (_, i) => `<i style="top:${(i * 100) / n}%;height:calc(${100 / n}% + 1px);--i:${i}"></i>`).join('');
    el.append(slats); el.classList.add('on');
    setTimeout(() => slats.remove(), 1500 + n * 40);
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  // Folders open, bars grow and the dial turns once a good part of them is on screen.
  seen(all('.io'), (el) => el.classList.add('on'), { threshold: 0.32 });

  // Words rise into place, one after the other. Whatever is already on screen stays put.
  const words = all('.head>*,.duo .stick>*,.rows>li,.meet>div:last-child>*,.story>div>*,.cert>div>*,.tools>div,.six>li,.expect>div,.hours>div:first-child>*,.ways .stick>*,.ways article,.faq>h2,.faq>p,.faq details,.close>div>*,.project section,.project div>h2,.cols4>div,.grid article>p')
    .filter((e) => !e.offsetParent || e.getBoundingClientRect().top > innerHeight * 0.96);
  words.forEach((e) => e.classList.add('rise'));
  seen(words, (e, i) => { e.style.setProperty('--d', `${i * 80}ms`); e.classList.add('on'); setTimeout(() => e.classList.remove('rise', 'on'), 1400 + i * 80); }, { rootMargin: '0px 0px -7% 0px' });
}

// The opening stays where it is while the next section slides over it, but only where all of it fits on the screen at once.
// Anywhere else (phones, short windows) it scrolls away like any other section, so nothing in it is covered before it is seen.
const pins = all('.pin'), dock = document.querySelector<HTMLElement>('.dock');
let low = innerHeight, across = innerWidth; // the lowest the window has been: phone browsers grow it as their own bars hide
const wide = matchMedia('(min-width: 1000px) and (min-height: 720px)');
const measure = () => {
  if (across !== innerWidth || matchMedia('(pointer: fine)').matches) { across = innerWidth; low = innerHeight; } else low = Math.min(low, innerHeight);
  pins.forEach((p) => {
    if (!p.offsetHeight) return;
    p.style.setProperty('--pin', `${bar.offsetHeight}px`);
    p.classList.toggle('held', move && p.offsetHeight + bar.offsetHeight + (dock?.offsetHeight ?? 0) <= low + 2);
  });
};
addEventListener('resize', measure);
new ResizeObserver(measure).observe(root); pins.forEach((p) => new ResizeObserver(measure).observe(p)); measure();

let last = scrollY, under = false, queued = false;
const frame = () => {
  queued = false;
  const y = scrollY, open = nav.classList.contains('open');
  const band = move && pins.find((p) => p.offsetHeight)?.nextElementSibling;
  const gap = band ? band.getBoundingClientRect().top - 48 : -1;
  if (gap > bar.offsetHeight) { under = true; bar.classList.remove('away', 'still'); }
  else if (under && gap <= 0) { under = false; bar.classList.add('away', 'still'); }
  bar.classList.toggle('below', under && !open);
  if (Math.abs(y - last) > 6) {
    if (!under) { bar.classList.toggle('away', y > last && y > 200 && !open); if (y < last) bar.classList.remove('still'); }
    last = y;
  }
  if (!move) return;
  // Steps: the line follows the scroll and lights each step as it reaches the dot.
  for (const path of all('.path')) {
    const r = path.getBoundingClientRect();
    if (!r.height || r.bottom < -100 || r.top > innerHeight + 100) continue;
    const way = path.querySelector<HTMLElement>('.way')!, steps = [...way.children] as HTMLElement[];
    if (wide.matches) {
      const p = clamp(-r.top / ((r.height - innerHeight) * 0.94)), long = way.scrollWidth, over = long - way.parentElement!.clientWidth + parseFloat(getComputedStyle(way.parentElement!).paddingLeft) * 2;
      way.style.setProperty('--p', p.toFixed(4)); way.style.setProperty('--x', `${(-over * clamp((p - 0.1) / 0.8)).toFixed(1)}px`);
      steps.forEach((s) => s.classList.toggle('lit', p * long >= s.offsetLeft + s.offsetWidth / 2 - 3));
    } else {
      const w = way.getBoundingClientRect(), head = innerHeight * 0.66 - w.top;
      way.style.setProperty('--p', clamp(head / w.height).toFixed(4)); way.style.removeProperty('--x');
      steps.forEach((s) => s.classList.toggle('lit', s.getBoundingClientRect().top + 14 <= innerHeight * 0.66));
    }
  }
};
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('hashchange', () => setTimeout(frame, 60)); frame();

// Pictures open larger over the page. Without scripts the link simply opens the picture.
const look = document.createElement('dialog');
look.className = 'look'; look.setAttribute('aria-label', 'Picture');
look.innerHTML = '<button type="button">Close</button><div tabindex="0"><img alt=""></div>';
look.addEventListener('click', () => look.close());
document.body.append(look);
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a.zoom') as HTMLAnchorElement | null;
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const to = look.querySelector('img')!;
  to.src = a.href; to.alt = a.querySelector('img')?.alt ?? '';
  to.classList.remove('wide');
  to.onload = () => to.classList.toggle('wide', to.naturalWidth > to.naturalHeight * 1.2);
  look.showModal();
});

// The chat behind her photo. Opening it shrinks the photo into the chat's round picture; the answers are the ones on this site.
const face = document.querySelector<HTMLElement>('.face');
if (face) {
  const get = <T extends HTMLElement>(s: string) => face.querySelector<T>(s)!;
  const tab = get<HTMLButtonElement>('.chat-tab'), box = get('.chat-box'), shut = get<HTMLButtonElement>('.chat-x'), log = get('.log'), asks = get('.asks');
  const her = get('.her'), img = get<HTMLImageElement>('.her img');
  tab.hidden = shut.hidden = false; box.inert = true;
  // Where her face is in the picture file, as parts of its width: middle, and half the size of the circle around it.
  const spot = { x: 0.458, y: 0.457, r: 0.3 };
  const fit = () => {
    const w = her.offsetWidth, h = her.offsetHeight, nw = +img.getAttribute('width')!, nh = +img.getAttribute('height')!;
    const full = nw * Math.max(w / nw, h / nh), x = (w - full) / 2 + spot.x * full, y = spot.y * full, r = spot.r * full;
    const at = box.getBoundingClientRect(), me = face.getBoundingClientRect(), size = 64, k = size / (2 * r);
    const set = (n: string, v: number) => face.style.setProperty(n, `${v.toFixed(2)}px`);
    set('--ct', Math.max(0, y - r)); set('--cr', w - x - r); set('--cb', h - y - r); set('--cl', x - r); set('--round', r);
    face.style.setProperty('--k', k.toFixed(4)); set('--tx', at.left - me.left + 18 + size / 2 - k * x); set('--ty', 16 + size / 2 - k * y);
  };
  const turn = (open: boolean) => {
    fit(); face.classList.toggle('open', open); tab.setAttribute('aria-expanded', String(open)); box.inert = !open; tab.inert = open;
    if (open) { shut.focus({ preventScroll: true }); face.scrollIntoView({ block: 'nearest', behavior: move ? 'smooth' : 'auto' }); } else tab.focus({ preventScroll: true });
  };
  tab.addEventListener('click', () => turn(true)); shut.addEventListener('click', () => turn(false));
  face.addEventListener('keydown', (e) => { if (e.key === 'Escape' && face.classList.contains('open')) turn(false); });
  new ResizeObserver(fit).observe(face);
  const add = (cls: string, text: string) => { const p = document.createElement('p'); p.className = cls; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  asks.addEventListener('click', (e) => {
    const b = (e.target as Element).closest('button'); if (!b) return;
    const next = (b.nextElementSibling ?? b.previousElementSibling) as HTMLElement | null;
    add('say-out', b.textContent!); b.remove(); (next ?? shut).focus({ preventScroll: true });
    if (!move) return void add('say-in', b.dataset.a!);
    const dots = document.createElement('p'); dots.className = 'say-in typing'; dots.setAttribute('aria-hidden', 'true'); dots.innerHTML = '<i></i><i></i><i></i>';
    log.append(dots); log.scrollTop = log.scrollHeight;
    setTimeout(() => { dots.remove(); add('say-in', b.dataset.a!); }, 650);
  });
}
