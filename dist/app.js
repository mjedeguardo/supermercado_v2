'use strict';

const glyphs = {
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 3h3l3 13h11l3-9H6"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  tag:'<path d="M20 13 13 20a2 2 0 0 1-3 0l-7-7V3h10l7 7a2 2 0 0 1 0 3Z"/><path d="M7.5 7.5h.01"/>',
  shop:'<path d="M4 10v11h16V10M3 10l2-6h14l2 6H3Zm6 11v-7h6v7"/>',
  flask:'<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h8a3 3 0 1 0 0-6H8a3 3 0 1 1 0-6h8"/>',
  play:'<path d="m8 5 12 7-12 7z"/>',
  volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  mute:'<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
  pause:'<path d="M9 5v14m6-14v14"/>',
  target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  enter:'<path d="M13 4h7v16h-7M3 12h13m-5-5 5 5-5 5"/>',
  user:'<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  shuffle:'<path d="M3 6h3c4 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c1 0 3-2 4-4m3-4c1-2 3-4 5-4h3m-4-4 4 4-4 4"/>',
  produce:'<path d="M12 7c-5-5-10 0-8 6 1 4 4 8 8 6 4 2 7-2 8-6 2-6-3-11-8-6Zm0 0c0-3 2-5 5-5"/>',
  grain:'<path d="M4 20 18 6m-8 8c-3 0-5-2-5-6 4 0 6 2 6 5m3-3c-3 0-5-2-5-6 4 0 6 2 6 5m-4 4c0 3 2 5 6 5 0-4-2-6-5-6m4-4c0 3 2 5 6 5 0-4-2-6-5-6"/>',
  milk:'<path d="M7 3h8v4l3 4v10H6V11l3-4V3m0 4h6m-9 4h12m-3 0v10"/>',
  bottle:'<path d="M9 3h6v3H9zm1 3v4l-3 4v6l1 1h8l1-1v-6l-3-4V6M7 15h10"/>',
  clean:'<path d="M8 4h10v3h-6v3l3 3v7H6v-7l3-3V7H8zm10 3v3m2-6h2M7 15h7"/>',
  snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3m-6 16 3-3 3 3"/>',
  up:'<path d="m5 14 7-7 7 7"/>',down:'<path d="m5 10 7 7 7-7"/>',
  left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m10 5 7 7-7 7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
};

const zones = [
  {name:'Frutas y verduras', icon:'produce', color:'#e3f2d9', ink:'#40662a', edge:'#adce9d', items:['Manzanas','Plátanos','Tomates','Papas'], offer:['Manzanas Fuji','S/ 4.90 por kg','−20%']},
  {name:'Abarrotes', icon:'grain', color:'#faebd4', ink:'#825623', edge:'#e3c38e', items:['Arroz','Aceite','Azúcar','Fideos','Lentejas'], offer:['Arroz extra 5 kg','S/ 19.90','−15%']},
  {name:'Lácteos', icon:'milk', color:'#e2edf9', ink:'#365c85', edge:'#afd0eb', items:['Leche','Yogur','Queso','Mantequilla'], offer:['Leche entera · Pack x6','S/ 21.90','−12%']},
  {name:'Bebidas', icon:'bottle', color:'#eae2f5', ink:'#694983', edge:'#ccb6e2', items:['Agua','Gaseosa','Jugo'], offer:['Agua mineral · Pack x6','S/ 8.90','−18%']},
  {name:'Limpieza', icon:'clean', color:'#ffe6df', ink:'#884d3f', edge:'#e8b5a5', items:['Detergente','Lavavajillas','Papel higiénico'], offer:['Detergente 2 kg','S/ 17.90','−25%']},
  {name:'Congelados', icon:'snow', color:'#dcefeb', ink:'#296c67', edge:'#a6d2cc', items:['Pollo congelado','Helado','Verduras congeladas'], offer:['Verduras congeladas 1 kg','S/ 10.90','−10%']}
].map((zone, index) => ({...zone, id:index+1, x:[8,39,70][index%3], y:index<3 ? 10 : 43}));

const entrance = [50,86];
const waypoints = [
  {id:'checkout',name:'Cajas',spokenName:'las cajas',icon:'cart',point:[16,76],color:'#e5ede7'},
  {id:'exit',name:'Salida',spokenName:'la salida',icon:'enter',point:[74,86],color:'#e0f1e6'},
  {id:'emergency',name:'Salida de emergencia',spokenName:'la salida de emergencia',icon:'enter',point:[84,8],color:'#d4f1e2'}
];
const metersPerStep = 0.5;
const offsets = {up:[0,-2], left:[-2,0], down:[0,2], right:[2,0]};
const directions = {up:'hacia arriba',down:'hacia abajo',left:'a la izquierda',right:'a la derecha'};
const speech = window.speechSynthesis;
const keys = {ArrowUp:'up',ArrowLeft:'left',ArrowDown:'down',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right'};
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const byId = id => document.getElementById(id);
const icon = name => '<i data-i="'+name+'"></i>';
const style = z => '--zone:'+z.color+';--ink:'+z.ink+';--edge:'+z.edge;
const code = zone => 'P0'+zone.id;
const same = (a,b) => a[0]===b[0] && a[1]===b[1];
const destinationOf = place => place.point ?? [2*Math.round((place.x+11)/2), 2*Math.ceil((place.y+26)/2)];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

let position = entrance;
let destination = null;
let route = [];
let timer = null;
let lastMove = 0;
let activeOffers = [];
let seenOffers = new Set();
let toastTimer;
let voiceEnabled = Boolean(speech && window.SpeechSynthesisUtterance);
let waitForVoiceUntil = 0;

function speak(message, interrupt = false) {
  if (!voiceEnabled || !message) return;
  if (interrupt) speech.cancel();
  else if (speech.speaking || speech.pending) return;
  const utterance = new SpeechSynthesisUtterance(message);
  const voices = speech.getVoices();
  const spanish = voices.find(voice => voice.lang.toLowerCase()==='es-pe')
    ?? voices.find(voice => /^es(?:-|$)/i.test(voice.lang));
  if (spanish) utterance.voice = spanish;
  utterance.lang = spanish?.lang ?? 'es-PE';
  speech.speak(utterance);
  waitForVoiceUntil = Date.now()+4500;
}

function announceMovement(dir) {
  if (!destination) {
    speak('Caminas '+directions[dir]+'.');
  } else if (route.length===1) {
    speak(arrivalMessage(destination.place, true),true);
  } else {
    speak(byId('route-step').textContent.replace(' m hasta ', ' metros hasta '), Boolean(timer));
  }
}

function addIcons(root = document) {
  root.querySelectorAll('i[data-i]:empty').forEach(node => {
    node.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[node.dataset.i]+'</svg>';
  });
}

function isWalkable([x,y]) {
  if (x<4 || x>96 || y<6 || y>88 || (x>=6 && x<=26 && y>=78)) return false;
  return zones.every(z => x < z.x-1 || x > z.x+23 || y < z.y-1 || y > z.y+23);
}

function findRoute(start, end) {
  const pending = [start];
  const parents = new Map([[start.join(), null]]);
  for (let index=0; index<pending.length; index++) {
    const point = pending[index];
    if (same(point,end)) {
      const path = [];
      for (let step=point; step; step=parents.get(step.join())) path.push(step);
      return path.reverse();
    }
    for (const [dx,dy] of Object.values(offsets)) {
      const next = [point[0]+dx,point[1]+dy];
      if (!isWalkable(next) || parents.has(next.join())) continue;
      parents.set(next.join(),point);
      pending.push(next);
    }
  }
  return [];
}

function draw() {
  const canvas = byId('path');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (destination) {
    const [x,y] = destinationOf(destination.place);
    ctx.beginPath();
    route.forEach(([px,py],index) => {
      if (index===0) ctx.moveTo(px*10,py*5.9);
      else ctx.lineTo(px*10,py*5.9);
    });
    ctx.setLineDash([13,9]);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    ctx.lineWidth=5;
    ctx.strokeStyle='#258c66';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(x*10,y*5.9,9,0,Math.PI*2);
    ctx.fillStyle='#e27c4f';
    ctx.fill();
    ctx.lineWidth=3;
    ctx.strokeStyle='#fff';
    ctx.stroke();
  }
  byId('avatar').style.left = position[0]+'%';
  byId('avatar').style.top = position[1]+'%';
}

function describeNextStep(path, placeName) {
  if (path.length < 2) return '';
  const [x,y] = path[0];
  const dx = path[1][0]-x;
  const dy = path[1][1]-y;
  let steps = 1;
  while (steps+1 < path.length && same(path[steps+1],[x+dx*(steps+1),y+dy*(steps+1)])) steps++;
  const direction = dx < 0 ? 'a la izquierda' : dx > 0 ? 'a la derecha' : dy < 0 ? 'hacia arriba' : 'hacia abajo';
  const meters = steps*metersPerStep;
  const distance = meters.toLocaleString('es-PE')+' '+(meters===1 ? 'metro' : 'metros');
  if (steps===path.length-1) return 'Camina '+distance+' '+direction+' para llegar a '+placeName+'.';
  const remaining = ((path.length-1)*metersPerStep).toLocaleString('es-PE');
  return 'Camina '+distance+' '+direction+'. Faltan '+remaining+' m hasta '+placeName+'.';
}

function arrivalMessage(place, spoken = false) {
  if (place.point) return 'Llegaste a '+place.spokenName+'.';
  return 'Llegaste al pasillo '+(spoken ? 'de '+place.name : code(place))+'.';
}

function update() {
  byId('avatar').classList.toggle('walking', Boolean(timer));
  route = destination ? findRoute(position,destinationOf(destination.place)) : [];
  const arrived = destination && route.length===1;
  byId('from').textContent = same(position,entrance) ? 'Entrada principal' : 'Tu ubicación';
  byId('to').textContent = destination ? destination.label+(destination.place.point ? '' : ' · '+code(destination.place)) : 'Selecciona un destino';
  byId('walk').disabled = !destination || arrived;
  byId('walk').innerHTML = icon(timer ? 'pause' : 'play')+'<span>'+(timer ? 'Pausar recorrido' : 'Iniciar recorrido')+'</span>';
  addIcons(byId('walk'));
  const status = byId('route-status');
  const message = arrived ? arrivalMessage(destination.place)
    : timer ? 'Recorrido en curso…'
    : destination ? 'Sigue la línea verde o inicia el recorrido.'
    : 'Elige un producto o toca un destino en el mapa.';
  if (status.textContent!==message) status.textContent = message;
  const instruction = byId('route-step');
  const nextStep = destination ? describeNextStep(route,destination.place.spokenName ?? destination.place.name) : '';
  instruction.hidden = !nextStep;
  if (instruction.textContent!==nextStep) instruction.textContent = nextStep;
  document.querySelectorAll('[data-place]').forEach(button => {
    button.setAttribute('aria-pressed',String(String(destination?.place.id)===button.dataset.place));
  });
  draw();
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function choose(place,label=place.name) {
  stop();
  if (voiceEnabled) speech.cancel();
  destination = {place,label};
  update();
}

function showOffer(zone) {
  const toast = byId('toast');
  const [name,price,discount] = zone.offer;
  toast.innerHTML = '<strong>Oferta cerca de ti · '+code(zone)+'</strong><span>'+escapeText(name)+' · '+escapeText(price)+' ('+escapeText(discount)+')</span><button aria-label="Cerrar oferta">'+icon('close')+'</button>';
  addIcons(toast);
  toast.querySelector('button').onclick = () => {toast.hidden=true;};
  toast.hidden=false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {toast.hidden=true;},7000);
}

function checkOffers() {
  const close = activeOffers.filter(z => {
    const [x,y] = destinationOf(z);
    return !seenOffers.has(z.id) && Math.abs(position[0]-x)+Math.abs(position[1]-y)<=10;
  });
  if (destination?.place.offer && !seenOffers.has(destination.place.id) && same(position,destinationOf(destination.place))) close.push(destination.place);
  if (!close.length) return;
  const zone = close[Math.floor(Math.random()*close.length)];
  seenOffers.add(zone.id);
  showOffer(zone);
}

function move(dir) {
  const now = Date.now();
  if (now-lastMove<130) return;
  lastMove=now;
  stop();
  const [dx,dy] = offsets[dir];
  const next = [position[0]+dx,position[1]+dy];
  if (isWalkable(next)) {
    position=next;
    checkOffers();
    update();
    announceMovement(dir);
    return;
  }
  update();
}

function toggleWalk() {
  if (timer) {
    stop();
    if (voiceEnabled) speech.cancel();
  } else if (route.length>1) {
    timer=setInterval(() => {
      if (voiceEnabled && Date.now()<waitForVoiceUntil && (speech.speaking || speech.pending)) return;
      const [x,y] = position;
      const [nx,ny] = route[1];
      const continuesStraight = route[2] && same(route[2],[nx+nx-x,ny+ny-y]);
      position=route[1];
      if (route.length===2) stop();
      checkOffers();
      update();
      if (!continuesStraight) announceMovement();
    },100);
    speak(byId('route-step').textContent.replace(' m hasta ', ' metros hasta '),true);
  }
  update();
}

function renderSearch() {
  const query = normalize(byId('search').value);
  const results = byId('results');
  results.hidden = !query;
  byId('categories').hidden = Boolean(query);
  if (!query) return;
  results.replaceChildren();
  for (const place of [...zones, ...waypoints]) {
    const matches = (place.items ?? []).filter(item => normalize(item).includes(query));
    if (normalize(place.name).includes(query)) matches.unshift(place.name);
    for (const label of matches) {
      const button = document.createElement('button');
      button.className = 'result';
      button.innerHTML = '<span class="cat-icon" style="--zone:'+place.color+'">'+icon(place.icon)+'</span><span>'+escapeText(label)+'</span><em>'+(place.point ? 'Mapa' : code(place))+'</em>';
      button.onclick=() => {
        byId('search').value='';
        renderSearch();
        choose(place,label);
        if (matchMedia('(max-width: 740px)').matches) byId('map-panel').scrollIntoView({block:'nearest'});
      };
      results.append(button);
    }
  }
  if (!results.childElementCount) results.innerHTML='<p>No hay coincidencias. Prueba con otro producto o destino.</p>';
  addIcons(results);
}

function refreshOffers() {
  const previous = activeOffers.map(z=>z.id);
  const pool = zones.filter(z=>!previous.includes(z.id));
  activeOffers=[];
  while (activeOffers.length<3) activeOffers.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  seenOffers.clear();
  byId('deal-list').innerHTML=activeOffers.map(z =>
    '<button class="deal" style="'+style(z)+'"><span class="deal-icon">'+icon(z.icon)+'</span><span><strong>'+escapeText(z.offer[0])+'</strong><small>'+escapeText(z.offer[1])+' · '+code(z)+'</small></span><span class="discount">'+escapeText(z.offer[2])+'</span></button>'
  ).join('');
  [...byId('deal-list').children].forEach((button,index)=>{
    button.onclick=()=>{
      const zone=activeOffers[index];
      choose(zone,zone.offer[0]);
      byId('nav-map').click();
    };
  });
  addIcons(byId('deal-list'));
}

zones.forEach(zone => {
  const category = document.createElement('button');
  category.className='category';
  category.dataset.place=zone.id;
  category.style.cssText=style(zone);
  category.innerHTML='<span class="cat-icon">'+icon(zone.icon)+'</span>'+zone.name+'<em>'+code(zone)+'</em>';
  category.onclick=()=>choose(zone);
  byId('category-list').append(category);

  const aisle = document.createElement('button');
  aisle.className='aisle';
  aisle.dataset.place=zone.id;
  aisle.style.cssText=style(zone)+';left:'+zone.x+'%;top:'+zone.y+'%';
  aisle.innerHTML=icon(zone.icon)+'<strong>'+zone.name+'</strong><small>'+code(zone)+'</small>';
  aisle.onclick=()=>choose(zone);
  byId('aisles').append(aisle);
});

for (const place of waypoints) {
  document.querySelector('[data-place="'+place.id+'"]').onclick=()=>choose(place);
}

for (const [dir,label] of Object.entries({up:'Arriba',left:'Izquierda',down:'Abajo',right:'Derecha'})) {
  const button=document.createElement('button');
  button.className='move-btn';
  button.setAttribute('aria-label','Caminar hacia '+label.toLowerCase());
  button.title=label;
  button.innerHTML=icon(dir);
  button.onclick=()=>move(dir);
  byId('controls').append(button);
}

document.addEventListener('keydown',event=>{
  if (event.target.matches('input,textarea,[contenteditable]') || event.altKey || event.ctrlKey || event.metaKey) return;
  const dir=keys[event.key];
  if (!dir) return;
  event.preventDefault();
  move(dir);
});
byId('search').addEventListener('input',renderSearch);
byId('search').addEventListener('keydown',event=>{
  if (event.key==='Enter') byId('results').querySelector('button')?.click();
});
byId('walk').onclick=toggleWalk;
const voiceButton = byId('voice');
voiceButton.hidden = !voiceEnabled;
voiceButton.onclick=()=>{
  voiceEnabled = !voiceEnabled;
  voiceButton.setAttribute('aria-pressed',String(voiceEnabled));
  voiceButton.innerHTML = icon(voiceEnabled ? 'volume' : 'mute')+'<span>Voz</span>';
  addIcons(voiceButton);
  if (voiceEnabled) speak('Guía por voz activada.');
  else speech.cancel();
};
byId('reset').onclick=()=>{
  stop();
  if (voiceEnabled) speech.cancel();
  position=entrance;
  destination=null;
  seenOffers.clear();
  byId('toast').hidden=true;
  byId('avatar').classList.add('instant');
  update();
  requestAnimationFrame(()=>requestAnimationFrame(()=>byId('avatar').classList.remove('instant')));
};
byId('shuffle').onclick=refreshOffers;
function navigate(section) {
  const deals=section==='deals';
  byId('nav-map').classList.toggle('active',!deals);
  byId('nav-deals').classList.toggle('active',deals);
  byId('nav-map').toggleAttribute('aria-current',!deals);
  byId('nav-deals').toggleAttribute('aria-current',deals);
  byId(deals ? 'offers' : 'map-panel').scrollIntoView({block:'start'});
}
byId('nav-map').onclick=()=>navigate('map');
byId('nav-deals').onclick=()=>navigate('deals');
addIcons();
refreshOffers();
update();

if (location.protocol!=='file:') {
  fetch('/api/catalog').then(response=>response.ok ? response.json() : {}).then(catalog=>{
    for (const zone of zones) {
      if (catalog[zone.id]) Object.assign(zone,catalog[zone.id]);
    }
    if (Object.keys(catalog).length) {
      refreshOffers();
      renderSearch();
    }
  }).catch(()=>{});
}
