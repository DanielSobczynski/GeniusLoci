// Scheduled 60-minute reach from Tyniec, 25 December 2026, 07:00–08:30 CET.
const data = [
  [100180,918], [140167,1327], [206608,1981], [283884,2650], [360493,3306],
  [428309,3842], [14248,152], [19212,211], [36255,367], [63383,702],
  [131191,1447], [220695,2277], [330719,3143], [445419,4043], [164891,1579],
  [238918,2225], [74252,741], [48641,543], [101976,1134]
];
const plot = document.querySelector('.ta-plot');
const output = plot.querySelector('output');
const tabs = [...plot.querySelectorAll('.ta-tabs button')];
const pl = document.documentElement.lang === 'pl';
const labels = pl ? ['mieszkańców','POI'] : ['residents','POIs'];
const format = new Intl.NumberFormat(pl ? 'pl-PL' : 'en-GB');
let metric = 0, selected = 6;
const bars = data.map((_, i) => {
  const button = document.createElement('button');
  button.append(document.createElement('span'));
  button.onclick = () => { selected = i; render(); };
  button.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    selected = Math.min(data.length-1, Math.max(0, i + (e.key === 'ArrowRight' ? 1 : -1)));
    render();
    bars[selected].focus();
  };
  plot.querySelector('.ta-bars').append(button);
  return button;
});
function render() {
  const ceiling = metric ? 4500 : 450000;
  tabs.forEach((tab, k) => tab.setAttribute('aria-pressed', String(k === metric)));
  bars.forEach((bar, i) => {
    const time = new Date((420 + i*5)*60000).toISOString().slice(11,16);
    const value = data[i][metric];
    bar.title = time + ' · ' + format.format(value) + ' ' + labels[metric];
    bar.setAttribute('aria-label', bar.title);
    bar.setAttribute('aria-pressed', String(i === selected));
    bar.tabIndex = i === selected ? 0 : -1;
    bar.firstElementChild.style.height = (100*value/ceiling) + '%';
  });
  output.textContent = bars[selected].title;
}
tabs.forEach((tab,k) => {tab.onclick = () => {metric=k;render();};});
render();
plot.hidden = false;
