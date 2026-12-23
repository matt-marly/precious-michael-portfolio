const offset = (zone: string, at: Date) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(at).map((x) => [x.type, +x.value]));
  return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(at.getTime() / 6e4) * 6e4) / 36e5;
};
const mod = (h: number) => ((h % 24) + 24) % 24;
const say = (h: number) => {
  const t = mod(h), m = Math.round((t % 1) * 60), n = Math.floor(t);
  return `${n % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''}${n < 12 ? 'am' : 'pm'}`;
};
export const same = (a: string, b: string, at: Date) => offset(a, at) === offset(b, at);
export const rowHtml = (zone: string, name: string, at: Date) => {
  const start = mod(9 + offset(zone, at) - offset('Africa/Lagos', at)), end = start + 9;
  const bars = end <= 24 ? [[start, 9]] : [[start, 24 - start], [0, end - 24]];
  const own = zone === 'Africa/Lagos' ? ' own' : '';
  return `<div class="hour${own}"><b>${name}</b><span>${say(start)} to ${say(end)}</span><i aria-hidden="true">${bars.map(([a, w]) => `<u style="left:${(a / 24) * 100}%;width:${(w / 24) * 100}%"></u>`).join('')}</i></div>`;
};
