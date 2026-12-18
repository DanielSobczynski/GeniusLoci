/* Static showcase. No public backend required.
   Metrics transcribed from the project's market analytics demo for the
   reference points at 5/10/15 minutes (inbound driving).
   Mean travel times are deliberately kept at the recorded two decimals. */
(() => {
  'use strict';
  const ranking = document.getElementById('ranking');
  if (!ranking) return;
  const en = document.documentElement.lang === 'en';
  const tr = (pl, english) => en ? english : pl;
  const int = new Intl.NumberFormat(en ? 'en-GB' : 'pl-PL');
  const decimal = new Intl.NumberFormat(en ? 'en-GB' : 'pl-PL', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const percent = new Intl.NumberFormat(en ? 'en-GB' : 'pl-PL', {maximumFractionDigits: 1});
  const data = [
    {id:'A', name:tr('Zachodni Kraków','Western Kraków'), lat:50.06, lon:19.91,
      metrics:{5:[84193,3.95,22],10:[450425,7.07,89],15:[804354,9.28,115]}},
    {id:'B', name:tr('Południowy Kraków','Southern Kraków'), lat:50.02, lon:19.93,
      metrics:{5:[137921,3.65,23],10:[450594,6.39,88],15:[893806,9.16,122]}},
    {id:'C', name:'Nowa Huta', lat:50.072, lon:20.037,
      metrics:{5:[140988,2.94,14],10:[420411,6.05,74],15:[825838,8.97,117]}}
  ];
  const weights = [...document.querySelectorAll('[data-weight]')];
  const winner = document.getElementById('winner');
  const normalized = document.getElementById('normalized');
  const exportButton = document.getElementById('export');
  const mapPanel = document.getElementById('map-panel');
  const mapButton = document.getElementById('load-map');
  const mapStatus = document.getElementById('map-status');
  const mapContainer = document.getElementById('demo-map');
  const pointLinks = document.getElementById('point-links');
  let current = null, map = null, loadingMap = false;
  const el = (tag, cls, content) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  function evaluate(cutoff, raw) {
    const sum = raw.reduce((a,b) => a+b, 0);
    if (sum <= 0) return null;
    const w = raw.map(x => x/sum);
    const candidates = data.map(d => ({...d, values:d.metrics[cutoff]}));
    const ranges = [0,1,2].map(j => {
      const col = candidates.map(c => c.values[j]);
      return [Math.min(...col),Math.max(...col)];
    });
    const results = candidates.map(c => {
      const value = c.values.reduce((acc,v,j) => {
        const [lo,hi] = ranges[j];
        const scaled = hi===lo ? 1 : (j===0 ? (v-lo)/(hi-lo) : (hi-v)/(hi-lo));
        return acc + w[j]*scaled;
      },0)*100;
      return {...c, score: Math.max(0,Math.min(100,value))};
    }).sort((a,b) => b.score-a.score || a.id.localeCompare(b.id));
    return {results, w, cutoff, raw};
  }
  function metric(label, value) {
    const group = el('div');
    group.append(el('dt','',label), el('dd','',value));
    return group;
  }
  function resultCard(row,index,results) {
    const first = Math.abs(row.score-results[0].score) < 1e-8;
    const card = el('article','gr-result'+(first ? ' is-first':''));
    card.dataset.site=row.id;
    const title=el('div','gr-result-title');
    const name=el('div','gr-result-name');
    const rank = results.findIndex(r=>Math.abs(r.score-row.score)<1e-8)+1;
    const code=el('span','gr-site-code',row.id); code.dataset.site=row.id;
    name.append(code,el('span','',rank+'. '+row.name));
    title.append(name,el('span','gr-result-score',decimal.format(row.score)));
    const track=el('div','gr-score-track'); track.setAttribute('aria-hidden','true');
    const bar=el('span'); bar.style.width=row.score+'%'; track.append(bar);
    const metrics=el('dl','gr-result-metrics');
    metrics.append(metric(tr('Mieszkańcy','Residents'),int.format(row.values[0])),
      metric(tr('Śr. czas dojazdu','Mean travel time'),decimal.format(row.values[1])+' min'),
      metric(tr('Konkurenci','Competitors'),int.format(row.values[2])));
    card.append(title,track,metrics);
    return card;
  }
  function render() {
    const cutoff = Number(document.querySelector('input[name="cutoff"]:checked').value);
    const raw = weights.map((input,i) => {
      document.getElementById('weight-value-'+i).textContent=input.value;
      return Number(input.value);
    });
    current=evaluate(cutoff,raw);
    winner.replaceChildren();
    ranking.replaceChildren();
    exportButton.disabled=!current;
    if (!current) {
      normalized.textContent=tr('Ustaw przynajmniej jedną wagę powyżej zera.','Set at least one weight above zero.');
      winner.append(el('strong','',tr('Brak rankingu','No ranking')));
      ranking.append(el('p','gr-help',tr('Zwiększ wagę dowolnego kryterium, aby obliczyć ranking.','Increase any criteria weight to calculate a ranking.')));
      return;
    }
    const {results,w}=current;
    normalized.textContent=tr('Znormalizowane: ','Normalised: ')+w.map(x=>percent.format(x*100)+'%').join(' / ');
    const leaders=results.filter(r=>Math.abs(r.score-results[0].score)<1e-8);
    const info=el('div');
    info.append(el('span','',leaders.length===1 ? tr('Najwyżej oceniona lokalizacja','Top-ranked candidate') : tr('Równorzędne lokalizacje','Joint top-ranked candidates')),
      el('strong','',leaders.map(r=>r.name).join(' · ')));
    const score=el('strong','gr-score',decimal.format(results[0].score));
    score.append(el('small','','/ 100'));
    winner.append(info,score);
    results.forEach((row,i)=>ranking.append(resultCard(row,i,results)));
  }
  document.querySelectorAll('input[name="cutoff"],[data-weight]').forEach(x=>x.addEventListener('input',render));
  document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{
    const preset=b.dataset.preset==='equal'?[33,33,33]:[60,40,0];
    weights.forEach((input,i)=>input.value=preset[i]);
    render();
  }));
  function csvQuote(value) { return '"'+String(value).replaceAll('"','""')+'"'; }
  exportButton.addEventListener('click',()=>{
    if(!current) return;
    const {results,w,cutoff}=current;
    const rows=[['candidate_id','candidate_name','inbound_minutes','accessible_population','mean_travel_time_min','fitness_competitors','weight_population','weight_time','weight_competition','relative_score_0_100']];
    results.forEach(r=>rows.push([r.id,r.name,cutoff,...r.values,...w.map(v=>v.toFixed(6)),r.score.toFixed(4)]));
    const blob=new Blob(['\uFEFF'+rows.map(row=>row.map(csvQuote).join(',')).join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=el('a'); a.href=url; a.download='georoute-demo-'+cutoff+'min.csv'; document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
  });

  // On-demand network map. Controls and results are independent of Leaflet
  // and external tiles; ordinary OSM point links remain available offline
  // as text, even when third-party map resources are blocked.
  for(const d of data) {
    const a=el('a','',d.id+' · '+d.name+' ('+d.lat.toFixed(3)+', '+d.lon.toFixed(3)+')');
    a.href='https://www.openstreetmap.org/?mlat='+d.lat+'&mlon='+d.lon+'#map=14/'+d.lat+'/'+d.lon;
    a.target='_blank'; a.rel='noopener';
    const li=el('li'); li.append(a); pointLinks.append(li);
  }
  function loadLeaflet() {
    if(window.L && document.querySelector('link[href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"]')?.sheet) return Promise.resolve();
    return new Promise((resolve,reject)=>{
      const css=document.createElement('link');
      css.rel='stylesheet'; css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      const script=document.createElement('script');
      script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      const timeout=setTimeout(()=>reject(new Error('Leaflet load timeout')),8500);
      let loaded=0;
      const ready=()=>{ if(++loaded===2){clearTimeout(timeout); window.L?resolve():reject(new Error('Leaflet unavailable'));} };
      const failed=()=>{clearTimeout(timeout); reject(new Error('Leaflet load failed'));};
      script.onload=ready; css.onload=ready;
      script.onerror=failed; css.onerror=failed;
      document.head.append(css,script);
    });
  }
  mapButton.setAttribute('aria-controls','map-panel');
  mapButton.setAttribute('aria-expanded','false');
  mapButton.addEventListener('click',async ()=>{
    mapPanel.hidden=false; mapButton.setAttribute('aria-expanded','true');
    if(map) { map.invalidateSize(); return; }
    if(loadingMap) return;
    loadingMap=true;
    mapContainer.classList.remove('unavailable');
    mapStatus.textContent=tr('Wczytywanie mapy…','Loading map…');
    try {
      await loadLeaflet();
      if(mapPanel.hidden) return;
      map=L.map(mapContainer,{scrollWheelZoom:false});
      const tileLayer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
        maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      }).addTo(map);
      tileLayer.on('tileerror',()=>{mapStatus.textContent=tr('Niektóre kafle mapy są niedostępne. Możesz otworzyć punkty w OpenStreetMap poniżej.', 'Some map tiles are unavailable. Open the reference points in OpenStreetMap below.');});
      const colors={A:'#426f89',B:'#36735c',C:'#9a672b'};
      data.forEach(d=>{
        const marker=L.circleMarker([d.lat,d.lon],{color:'#fff',weight:2,fillColor:colors[d.id],fillOpacity:1,radius:10}).addTo(map);
        marker.bindTooltip(d.id+' · '+d.name,{direction:'top',permanent:true,offset:[0,-8]});
      });
      map.fitBounds(data.map(d=>[d.lat,d.lon]),{padding:[35,35],maxZoom:12});
      mapStatus.textContent='';
    } catch (error) {
      mapContainer.classList.add('unavailable');
      mapStatus.textContent=tr('Podkład mapowy jest niedostępny. Lokalizacje możesz otworzyć w OpenStreetMap, a ranking nadal działa.', 'Map resources are unavailable. Open the points in OpenStreetMap; ranking remains available.');
    } finally { loadingMap=false; }
  });
  document.getElementById('close-map').addEventListener('click',()=>{
    mapPanel.hidden=true; mapButton.setAttribute('aria-expanded','false'); mapButton.focus();
  });
  render();
})();
