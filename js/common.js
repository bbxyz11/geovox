// ═══ SVG ICON SYSTEM ═══
// All icons: outlined, 1.5px stroke, round caps. Usage: ICONS.globe, ICONS.pin, etc.
const ICONS={
  globe:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10A15 15 0 0112 2z"/></svg>`,
  pin:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  map:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
  compass:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  streetview:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><path d="M12 8v4"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/></svg>`,
  users:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  book:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>`,
  trophy:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 01-2-2V5a2 2 0 012-2h2"/><path d="M18 9h2a2 2 0 002-2V5a2 2 0 00-2-2h-2"/><path d="M4 22h16"/><path d="M10 22V8a6 6 0 0112 0v14"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 19.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 19.24 17 22"/></svg>`,
  chart:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>`,
  gear:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  logout:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  back:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  flag:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  x:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  play:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  search:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  clock:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  star:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  mountain:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l4 8 5-5 5 15H2L8 3z"/></svg>`,
  send:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  lightbulb:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z"/></svg>`,
  skip:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`,
  bug:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="8" height="14" rx="4"/><path d="M6 10H2"/><path d="M22 10h-4"/><path d="M6 18H2"/><path d="M22 18h-4"/><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>`,
  volume:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 010 14.14"/><path d="M15.54 8.46a5 5 0 010 7.07"/></svg>`,
  maptheme:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
  friend:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
  game:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4m-2-2v4"/><circle cx="17" cy="11" r="1"/><circle cx="15" cy="14" r="1"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
};
// Helper: wrap icon in sized span. Usage: icon('globe'), icon('pin','24px')
function icon(name,size){let s=size||'20px';return `<span class="gv-icon" style="width:${s};height:${s};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">${ICONS[name]||''}</span>`;}

let S={v:"landing",tab:"builtin",fc:null,cs:[],sel:null,qi:[],ci:0,sc:0,mis:[],fb:null,map:null,hint:false,retryMode:false,user:null,stats:null,history:null,svHistory:null,svStats:null,profileTab:'maps',menuOpen:false,timerStart:null,timerInterval:null,nickname:'Anonim',leaderboard:null,lang:'pl'};

// ═══ GAME PREFERENCES ═══
let GP={mapTheme:'dark',compassSize:'normal',animations:true};
try{let saved=localStorage.getItem('gvPrefs');if(saved)Object.assign(GP,JSON.parse(saved));}catch(e){}
function saveGP(){try{localStorage.setItem('gvPrefs',JSON.stringify(GP));}catch(e){}}
function gpSetMap(v){GP.mapTheme=v;saveGP();document.querySelectorAll('.gear-opt[data-g="map"]').forEach(b=>{b.classList.toggle('gear-sel',b.dataset.v===v);});gpApplyMapTheme();}
function gpSetCompass(v){GP.compassSize=v;saveGP();document.querySelectorAll('.gear-opt[data-g="compass"]').forEach(b=>{b.classList.toggle('gear-sel',b.dataset.v===v);});gpApplyCompass();}
function gpSetAnim(v){GP.animations=v;saveGP();document.querySelectorAll('.gear-opt[data-g="anim"]').forEach(b=>{b.classList.toggle('gear-sel',b.dataset.v===(v?'on':'off'));});gpApplyAnim();}
function gpApplyAnim(){document.documentElement.classList.toggle('no-animations',!GP.animations);}
gpApplyAnim();
function gpTileUrl(){
  if(GP.mapTheme==='light')return'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
  if(GP.mapTheme==='voyager')return'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
  if(GP.mapTheme==='satellite')return'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  return'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
}
function gpApplyMapTheme(){
  [SV.miniMap,MP.miniMap,S.map].forEach(m=>{if(!m)return;m.eachLayer(l=>{if(l._url&&l._url.includes('{z}'))m.removeLayer(l);});L.tileLayer(gpTileUrl(),{maxZoom:18,minZoom:1}).addTo(m);});
  let bg=GP.mapTheme==='dark'?'#0a0a0e':GP.mapTheme==='light'?'#e8e0d0':'#1a1a2e';
  document.querySelectorAll('.leaflet-container').forEach(el=>el.style.background=bg);
}
function gpApplyCompass(){
  let bar=document.getElementById('svCompassBar');
  if(!bar)return;
  let hide=GP.compassSize==='hidden';
  bar.style.display=hide?'none':'';
  bar.style.transform=`translateX(-50%) scale(${GP.compassSize==='small'?0.8:1})`;
}
function compassHtml(){
  // 36 ticks per 360° (every 10°): N . . NE . . E . . SE . . S . . SW . . W . . NW . .
  // Each tick = 20px, total 720px per 360°. We repeat 3x for seamless wrap.
  let labels=['N','','','NE','','','E','','','SE','','','S','','','SW','','','W','','','NW','','','N','','','NE','','','E','','','SE','','','S'];
  let ticks='';
  for(let rep=0;rep<3;rep++){
    for(let i=0;i<36;i++){
      let lbl=labels[i]||'';
      let cls='compass-tick';
      if(lbl==='N')cls+=' dir n-dir';
      else if(lbl.length===1)cls+=' dir';
      else if(lbl.length===2)cls+=' sub-dir';
      ticks+=`<div class="${cls}">${lbl}</div>`;
    }
  }
  return `<div class="sv-compass-bar" id="svCompassBar"><div class="fade-l"></div><div class="fade-r"></div><div class="needle"></div><div class="compass-track" id="compassTrack">${ticks}</div></div>`;
}
// Lerp compass for smooth "drag" feel
let _compassTarget=0,_compassCurrent=0,_compassRAF=null;
function updateCompassHeading(h){
  _compassTarget=h;
  if(!_compassRAF)_compassRAF=requestAnimationFrame(_compassLerp);
}
function _compassLerp(){
  // Shortest angle delta
  let diff=_compassTarget-_compassCurrent;
  if(diff>180)diff-=360;
  if(diff<-180)diff+=360;
  _compassCurrent+=diff*0.15;
  // Normalize
  if(_compassCurrent<0)_compassCurrent+=360;
  if(_compassCurrent>=360)_compassCurrent-=360;
  let track=document.getElementById('compassTrack');
  if(track){
    // 36 ticks × 20px = 720px per 360°
    let px=(_compassCurrent/360)*720;
    track.style.transform='translateX('+(-px-720+160)+'px)';
  }
  if(Math.abs(diff)>0.1){
    _compassRAF=requestAnimationFrame(_compassLerp);
  }else{
    _compassRAF=null;
  }
}
let _gearOpen=false;
function toggleGear(e){if(e)e.stopPropagation();_gearOpen=!_gearOpen;let p=document.getElementById('gearPanel');if(p)p.classList.toggle('open',_gearOpen);}
document.addEventListener('click',e=>{if(_gearOpen&&!e.target.closest('.gear-panel')&&!e.target.closest('.gear-btn-inline')&&!e.target.closest('.gear-btn-game')){_gearOpen=false;let p=document.getElementById('gearPanel');if(p)p.classList.remove('open');}});
function gearPanel(isTop){
  let ml=S.lang==='en';
  return `<div class="gear-panel${isTop?' gp-top':''}" id="gearPanel">
<div class="gear-title">${ml?'Game settings':'Ustawienia gry'}</div>
<div class="gear-group"><div class="gear-label">${ml?'Map theme':'Styl mapy'}</div><div class="gear-opts">
<button class="gear-opt${GP.mapTheme==='dark'?' gear-sel':''}" data-g="map" data-v="dark" onclick="gpSetMap('dark')">${ml?'Dark':'Ciemna'}</button>
<button class="gear-opt${GP.mapTheme==='light'?' gear-sel':''}" data-g="map" data-v="light" onclick="gpSetMap('light')">${ml?'Light':'Jasna'}</button>
<button class="gear-opt${GP.mapTheme==='voyager'?' gear-sel':''}" data-g="map" data-v="voyager" onclick="gpSetMap('voyager')">Voyager</button>
<button class="gear-opt${GP.mapTheme==='satellite'?' gear-sel':''}" data-g="map" data-v="satellite" onclick="gpSetMap('satellite')">${ml?'Satellite':'Satelita'}</button>
</div></div>
<div class="gear-sep"></div>
<div class="gear-group"><div class="gear-label">${ml?'Compass':'Kompas'}</div><div class="gear-opts">
<button class="gear-opt${GP.compassSize==='normal'?' gear-sel':''}" data-g="compass" data-v="normal" onclick="gpSetCompass('normal')">${ml?'Normal':'Normalny'}</button>
<button class="gear-opt${GP.compassSize==='small'?' gear-sel':''}" data-g="compass" data-v="small" onclick="gpSetCompass('small')">${ml?'Small':'Mały'}</button>
<button class="gear-opt${GP.compassSize==='hidden'?' gear-sel':''}" data-g="compass" data-v="hidden" onclick="gpSetCompass('hidden')">${ml?'Hidden':'Ukryty'}</button>
</div></div>
<div class="gear-sep"></div>
<div class="gear-group"><div class="gear-label">${ml?'Sounds':'Dźwięki'}</div><div class="gear-opts">
<button class="gear-opt${_sfxEnabled?' gear-sel':''}" data-g="sfx" data-v="on" onclick="sfxToggle(true);this.classList.add('gear-sel');this.nextElementSibling.classList.remove('gear-sel')">ON</button>
<button class="gear-opt${!_sfxEnabled?' gear-sel':''}" data-g="sfx" data-v="off" onclick="sfxToggle(false);this.classList.add('gear-sel');this.previousElementSibling.classList.remove('gear-sel')">OFF</button>
</div></div>
<div class="gear-sep"></div>
<div class="gear-group"><div class="gear-label">${ml?'Volume':'Głośność'}</div><div class="gear-slider-wrap">
<input type="range" class="gear-slider" min="0" max="1" step="0.05" value="${_sfxVolume}" oninput="sfxSetVol(parseFloat(this.value));this.nextElementSibling.textContent=Math.round(this.value*100)+'%'">
<span class="gear-slider-val">${Math.round(_sfxVolume*100)}%</span>
</div></div>
<div class="gear-sep"></div>
<div class="gear-group"><div class="gear-label">${ml?'Animations':'Animacje'}</div><div class="gear-opts">
<button class="gear-opt${GP.animations?' gear-sel':''}" data-g="anim" data-v="on" onclick="gpSetAnim(true)">ON</button>
<button class="gear-opt${!GP.animations?' gear-sel':''}" data-g="anim" data-v="off" onclick="gpSetAnim(false)">OFF</button>
</div></div>
</div>`;
}
function gearInline(){return `<button class="gear-btn-inline" onclick="toggleGear(event)" title="${S.lang==='en'?'Game settings':'Ustawienia gry'}">${icon('gear','16px')}</button>${gearPanel(true)}`;}
function gearGame(){return `<button class="gear-btn-game" onclick="toggleGear(event)">${icon('gear','16px')}</button>${gearPanel(false)}`;}

// ═══ i18n SYSTEM ═══

const UI_PL={subtitle:"Interaktywna platforma do nauki geografii.<br>Wskazuj, ucz się, sprawdzaj swoją wiedzę.",physMaps:"Mapy fizyczne",physDesc:"Morza, góry, rzeki, wyspy, pustynie — wskazuj elementy na interaktywnej mapie świata",avail:"Dostępne",soon:"Wkrótce",soonT:"Wkrótce...",soonD:"Nowe tryby nauki pojawią się w kolejnych aktualizacjach platformy",svDesc:"Rozpoznaj lokalizację na podstawie widoku Street View — eksploruj i zgaduj!",chooseSet:"Wybierz <span>zestaw</span>",chooseSub:"Wskazuj elementy geograficzne na interaktywnej mapie",ready:"Gotowe zestawy",custom:"Własne zestawy",allF:"Wszystkie",el1:"element",el24:"elementy",el5:"elementów",noSets:"Brak zestawów.",noCust:"Brak własnych zestawów — stwórz pierwszy.",createNew:"+ Stwórz nowy zestaw",stats:"Statystyki",clickM:"Wskaż na mapie",clickD:"Klikaj w miejsca, gdzie znajduje się dany element — sprawdź swoją wiedzę!",learnM:"Tryb nauki",learnD:"Przeglądaj lokalizacje elementów na mapie — bez presji czasu",start:"Rozpocznij",explore:"Eksploruj",lb:"Ranking najlepszych",noLb:"Brak bezbłędnych wyników — bądź pierwszy!",ok:"OK",bad:"ŹLE",nr:"NR",back:"Wróć",hit:"Trafione!",close:"Blisko",fromT:"km od celu",skip:"Pominięto",exc:"Doskonale!",good:"Dobra robota!",notBad:"Nieźle!",keep:"Ćwicz dalej!",corr:"poprawnych odpowiedzi",abort:"(przerwano)",toRev:"Elementy do powtórki",retry:"Popraw się",retryA:"Spróbuj jeszcze raz",menu:"← Menu",again:"Zagraj ponownie",perf:"bezbłędnie! ★",myStats:"Moje statystyki",done:"Ukończone testy",avg:"Średni wynik",best:"Najlepszy wynik",retrySes:"sesji \"Popraw się\" (nie liczone do średniej)",hist:"Historia",noRes:"Brak wyników — zagraj swój pierwszy quiz!",toRev2:"do powtórki",sett:"Ustawienia",nickL:"Twój nick (widoczny w rankingach)",nickP:"Wpisz nick...",save:"Zapisz",nickOk:"✓ Nick zapisany!",newSet:"Nowy zestaw",cont:"Kontynent",cat:"Kategoria",catP:"np. Góry, Rzeki...",elLbl:"Elementy — nazwa, szer. geogr., dł. geogr.",saveSet:"Zapisz zestaw",svSolo:"STREETVOX · SOLO",svCfg:"Konfiguracja gry",svCfgS:"Dostosuj grę do swoich preferencji",svGM:"Tryb gry",svRnd:"Liczba rund",svTL:"Limit czasu na rundę",svNL:"Bez limitu",svStart:"Rozpocznij grę",svMP:"Multiplayer",svMPD:"Rywalizuj z innymi graczami w czasie rzeczywistym",svAll:"Wszystkie lokalizacje",svAllD:"Losowe lokalizacje z całego świata",svCap:"Tylko stolice",svCapD:"Stolice państw z całego świata",svCity:"Znane miasta",svCityD:"Najbardziej rozpoznawalne miasta świata",svGuess:"Zgaduj!",svRound:"RUNDA",svPts:"pkt",svEnd:"Zakończ",svNext:"Następna runda →",svTimeUp:"Czas minął!",svPo:"punktów",svMax:"możliwych punktów",svBk:"← StreetVox",svSearch:"Szukanie lokalizacji...",svUnk:"Nieznana lokalizacja",login:"Zaloguj się",logout:"Wyloguj się",learnT:"TRYB NAUKI",elem:"ELEM.",lang:"Język",
// Nick picker
npTitle:"Wybierz swój nick",npSub:"Nick musi być unikalny i będzie widoczny dla innych graczy",npTaken:"Ten nick jest już zajęty",npShort:"Nick musi mieć 3-20 znaków",npConfirm:"Potwierdź nick",
// Friends
frTitle:"Znajomi",frAdd:"Dodaj znajomego",frAddP:"Wpisz nick znajomego...",frSend:"Wyślij",frPending:"Oczekujące",frAccepted:"Znajomi",frAccept:"Akceptuj",frReject:"Odrzuć",frRemove:"Usuń",frNone:"Brak znajomych",frNotFound:"Nie znaleziono gracza o tym nicku",frSent:"Zaproszenie wysłane!",frSelf:"Nie możesz dodać siebie!",frAlready:"Już dodany!",frIncoming:"Zaproszenia do Ciebie",frOutgoing:"Wysłane zaproszenia",
// Multiplayer
mpTitle:"STREETVOX · MULTIPLAYER",mpCreate:"Stwórz pokój",mpJoin:"Dołącz do pokoju",mpRandom:"Losowy przeciwnik",mpFriend:"Graj ze znajomym",mpWait:"Oczekiwanie na graczy...",mpPlayers:"Gracze w pokoju",mpStartWhen:"Host rozpocznie grę gdy wszyscy będą gotowi",mpStart:"Rozpocznij grę!",mpLeave:"Opuść pokój",mpSearching:"Szukanie przeciwnika...",mpCancel:"Anuluj",mpRound:"Runda",mpWaiting:"Czekam na innych graczy...",mpAllDone:"Wszyscy zgadli!",mpResults:"Wyniki multiplayer",mpYou:"TY",mpWinner:"Zwycięzca!",mpCode:"Kod pokoju",mpCopy:"Kopiuj",mpCopied:"Skopiowano!",mpJoinCode:"Wpisz kod pokoju",mpJoinBtn:"Dołącz",mpInvFriend:"Zaproś znajomego",mpOr:"lub",
// Political Maps
pmTitle:"Mapy polityczne",pmDesc:"Flagi, granice, stolice — poznaj kraje świata",pmChoose:"Wybierz kontynent",pmWorld:"Cały świat",pmLearn:"Tryb nauki",pmLearnD:"Przeglądaj kraje na mapie — bez presji",pmType:"Tryb wpisywania",pmTypeD:"Wpisuj nazwy krajów z pamięci",pmClick:"Tryb odgadywania",pmClickD:"Nazwa państwa pojawia się — wskaż je na mapie",pmFound:"odgadnięte",pmLeft:"pozostało",pmTypePh:"Wpisz nazwę państwa...",pmCorrectAll:"Brawo! Wszystkie państwa odgadnięte!",pmCountries:"krajów",pmLoading:"Ładowanie granic..."};


const UI_EN={subtitle:"Interactive geography learning platform.<br>Point, learn, test your knowledge.",physMaps:"Physical Maps",physDesc:"Seas, mountains, rivers, islands, deserts — point elements on an interactive world map",avail:"Available",soon:"Soon",soonT:"Coming soon...",soonD:"New learning modes will appear in future updates",svDesc:"Identify the location from Street View — explore and guess!",chooseSet:"Choose a <span>set</span>",chooseSub:"Point geographic elements on an interactive map",ready:"Ready sets",custom:"Custom sets",allF:"All",el1:"element",el24:"elements",el5:"elements",noSets:"No sets available.",noCust:"No custom sets — create your first one.",createNew:"+ Create new set",stats:"Statistics",clickM:"Point on map",clickD:"Click where the element is located — test your knowledge!",learnM:"Learn mode",learnD:"Browse element locations on the map — no time pressure",start:"Start",explore:"Explore",lb:"Leaderboard",noLb:"No perfect scores yet — be the first!",ok:"OK",bad:"WRONG",nr:"NR",back:"Back",hit:"Hit!",close:"Close",fromT:"km from target",skip:"Skipped",exc:"Excellent!",good:"Good job!",notBad:"Not bad!",keep:"Keep practicing!",corr:"correct answers",abort:"(aborted)",toRev:"Elements to review",retry:"Try again",retryA:"Try once more",menu:"← Menu",again:"Play again",perf:"flawless! ★",myStats:"My statistics",done:"Completed tests",avg:"Average score",best:"Best score",retrySes:"retry sessions (not counted in average)",hist:"History",noRes:"No results — play your first quiz!",toRev2:"to review",sett:"Settings",nickL:"Your nickname (visible in rankings)",nickP:"Enter nickname...",save:"Save",nickOk:"✓ Nickname saved!",newSet:"New set",cont:"Continent",cat:"Category",catP:"e.g. Mountains, Rivers...",elLbl:"Elements — name, latitude, longitude",saveSet:"Save set",svSolo:"STREETVOX · SOLO",svCfg:"Game configuration",svCfgS:"Customize the game to your preferences",svGM:"Game mode",svRnd:"Number of rounds",svTL:"Time limit per round",svNL:"No limit",svStart:"Start game",svMP:"Multiplayer",svMPD:"Compete with other players in real time",svAll:"All locations",svAllD:"Random locations from around the world",svCap:"Capitals only",svCapD:"Country capitals from around the world",svCity:"Famous cities",svCityD:"Most recognizable cities in the world",svGuess:"Guess!",svRound:"ROUND",svPts:"pts",svEnd:"End",svNext:"Next round →",svTimeUp:"Time's up!",svPo:"points",svMax:"possible points",svBk:"← StreetVox",svSearch:"Searching locations...",svUnk:"Unknown location",login:"Sign in",logout:"Sign out",learnT:"LEARN MODE",elem:"ELEM.",lang:"Language",
npTitle:"Choose your nickname",npSub:"Nickname must be unique and will be visible to other players",npTaken:"This nickname is already taken",npShort:"Nickname must be 3-20 characters",npConfirm:"Confirm nickname",
frTitle:"Friends",frAdd:"Add friend",frAddP:"Enter friend's nickname...",frSend:"Send",frPending:"Pending",frAccepted:"Friends",frAccept:"Accept",frReject:"Reject",frRemove:"Remove",frNone:"No friends yet",frNotFound:"No player found with this nickname",frSent:"Invitation sent!",frSelf:"You can't add yourself!",frAlready:"Already added!",frIncoming:"Invitations to you",frOutgoing:"Sent invitations",
mpTitle:"STREETVOX · MULTIPLAYER",mpCreate:"Create room",mpJoin:"Join room",mpRandom:"Random opponent",mpFriend:"Play with friend",mpWait:"Waiting for players...",mpPlayers:"Players in room",mpStartWhen:"Host will start when everyone is ready",mpStart:"Start game!",mpLeave:"Leave room",mpSearching:"Searching for opponent...",mpCancel:"Cancel",mpRound:"Round",mpWaiting:"Waiting for other players...",mpAllDone:"Everyone guessed!",mpResults:"Multiplayer results",mpYou:"YOU",mpWinner:"Winner!",mpCode:"Room code",mpCopy:"Copy",mpCopied:"Copied!",mpJoinCode:"Enter room code",mpJoinBtn:"Join",mpInvFriend:"Invite friend",mpOr:"or",
// Political Maps
pmTitle:"Political Maps",pmDesc:"Flags, borders, capitals — discover the world's countries",pmChoose:"Choose continent",pmWorld:"Whole world",pmLearn:"Learn mode",pmLearnD:"Browse countries on the map — no pressure",pmType:"Typing mode",pmTypeD:"Type country names from memory",pmClick:"Guessing mode",pmClickD:"Country name appears — point it on the map",pmFound:"found",pmLeft:"remaining",pmTypePh:"Type a country name...",pmCorrectAll:"Amazing! All countries found!",pmCountries:"countries",pmLoading:"Loading borders..."};

function t(k){return S.lang==='en'?UI_EN[k]||UI_PL[k]||k:UI_PL[k]||k;}

const CAT_EN={"Morza i zatoki":"Seas and bays","Góry":"Mountains","Niziny":"Lowlands","Wyżyny":"Highlands","Rzeki":"Rivers","Jeziora":"Lakes","Wyspy":"Islands","Półwyspy":"Peninsulas","Cieśniny":"Straits","Pustynie":"Deserts","Kanały":"Canals"};
function contN(pl){return S.lang==='en'?(CONT_EN[pl]||pl):pl;}
function catN(pl){return S.lang==='en'?(CAT_EN[pl]||pl):pl;}

const GN={"Morze Barentsa":"Barents Sea","Morze Białe":"White Sea","Morze Norweskie":"Norwegian Sea","Morze Północne":"North Sea","Zatoka Biskajska":"Bay of Biscay","Morze Liguryjskie":"Ligurian Sea","Morze Tyrreńskie":"Tyrrhenian Sea","Morze Śródziemne":"Mediterranean Sea","Morze Adriatyckie":"Adriatic Sea","Morze Jońskie":"Ionian Sea","Morze Egejskie":"Aegean Sea","Morze Czarne":"Black Sea","Morze Bałtyckie":"Baltic Sea","Zatoka Fińska":"Gulf of Finland","Zatoka Botnicka":"Gulf of Bothnia","Morze Arabskie":"Arabian Sea","Morze Czerwone":"Red Sea","Zatoka Perska":"Persian Gulf","Zatoka Bengalska":"Bay of Bengal","Morze Południowochińskie":"South China Sea","Morze Wschodniochińskie":"East China Sea","Morze Żółte":"Yellow Sea","Morze Japońskie":"Sea of Japan","Morze Ochockie":"Sea of Okhotsk","Morze Beringa":"Bering Sea","Morze Kaspijskie":"Caspian Sea","Morze Aralskie":"Aral Sea","Zatoka Tajlandzka":"Gulf of Thailand","Zatoka Adeńska":"Gulf of Aden","Zatoka Gwinejska":"Gulf of Guinea","Kanał Mozambicki":"Mozambique Channel","Morze Karaibskie":"Caribbean Sea","M. Karaibskie":"Caribbean Sea","Zatoka Meksykańska":"Gulf of Mexico","Zatoka Hudsona":"Hudson Bay","Morze Beauforta":"Beaufort Sea","Zatoka Alaska":"Gulf of Alaska","Zatoka Alaski":"Gulf of Alaska","Zatoka Kalifornijska":"Gulf of California","Cieśnina Jukatańska":"Yucatan Strait","Cieśnina Hudsona":"Hudson Strait","Cieśnina Drake'a":"Drake Passage","Morze Koralowe":"Coral Sea","Morze Tasmana":"Tasman Sea","Wielka Zat. Australijska":"Great Australian Bight","Zatoka Karpentaria":"Gulf of Carpentaria","Morze Karskie":"Kara Sea","Cieś. Gibraltarska":"Strait of Gibraltar","Cieś. Sycylijska":"Strait of Sicily","Bosfor":"Bosphorus","Cieś. Duńskie":"Danish Straits","Cieś. Kaletańska":"Strait of Dover","La Manche":"English Channel","Cieś. Beringa":"Bering Strait","Malakka":"Strait of Malacca","Kanał Sueski":"Suez Canal","Kanał Panamski":"Panama Canal","Torresa":"Torres Strait","Bassa":"Bass Strait","Skandynawskie":"Scandinavian Mts","Alpy":"Alps","Rudawy":"Ore Mountains","Jura":"Jura","Wogezy":"Vosges","Karpaty":"Carpathians","Bałkany":"Balkans","Dynarskie":"Dinaric Alps","Apeniny":"Apennines","Pireneje":"Pyrenees","Betyckie":"Baetic Mountains","Iberyjskie":"Iberian Mountains","Ural":"Ural Mountains","Harz":"Harz","Himalaje":"Himalayas","Hindukusz":"Hindu Kush","Karakorum":"Karakoram","Kunlun":"Kunlun Mts","Tienszan":"Tian Shan","Ałtaj":"Altai Mts","Kaukaz":"Caucasus","Elburs":"Alborz","Zagroz":"Zagros","Taurus":"Taurus","Sajany":"Sayan Mts","Pamir":"Pamir","Atlas":"Atlas Mts","Smocze":"Drakensberg","Przylądkowe":"Cape Fold Mts","Kordyliery":"Cordillera","Appalachy":"Appalachians","Skaliste":"Rocky Mountains","Alaska":"Alaska Range","Andy":"Andes","Wielkie Góry Wododziałowe":"Great Dividing Range","Francuska":"French Lowlands","Północnoniemiecka":"North German Plain","Polska":"Polish Lowlands","Polesie":"Polesia","Wołoska":"Wallachian Plain","Wielka Nizina Węgierska":"Great Hungarian Plain","Czarnomorska":"Black Sea Lowlands","Wschodnioeuropejska":"East European Plain","Indusu":"Indus Plain","Gangesu":"Ganges Plain","Chińska":"Chinese Lowlands","Turańska":"Turan Lowland","Zachodnio-syberyjska":"West Siberian Plain","Mongolska":"Mongolian Plateau","La Platy":"La Plata Lowlands","Amazonki":"Amazon Basin","Orinoko":"Orinoco Lowlands","Skandynawski":"Scandinavian Peninsula","Kolski":"Kola Peninsula","Jutlandzki":"Jutland","Bretoński":"Brittany","Iberyjski":"Iberian Peninsula","Apeniński":"Italian Peninsula","Bałkański":"Balkan Peninsula","Dekan":"Deccan Plateau","Tybetańska":"Tibetan Plateau","Irańska":"Iranian Plateau","Środkowo-syberyjska":"Central Siberian Plateau","Arabski":"Arabian Peninsula","Abisyńska":"Ethiopian Highlands","Wschodnio-afrykańska":"East African Plateau","Brazylijska":"Brazilian Highlands","Gujańska":"Guiana Highlands","Patagonska":"Patagonian Plateau","Patagonska":"Patagonian Plateau","Środkowoaustralijska":"Central Australian","Zachodnioaustralijska":"Western Australian","Podolska":"Podolian Upland","Wołyńska":"Volhynian Upland","Środkoworosyjska":"Central Russian Upland","Islandia":"Iceland","Wielka Brytania":"Great Britain","Irlandia":"Ireland","Gotlandia":"Gotland","Sardynia":"Sardinia","Korsyka":"Corsica","Sycylia":"Sicily","Kreta":"Crete","Cypr":"Cyprus","Malta":"Malta","Japońskie":"Japanese Islands","Honsiu":"Honshu","Tajwan":"Taiwan","Filipiny":"Philippines","Borneo":"Borneo","Sumatra":"Sumatra","Jawa":"Java","Cejlon":"Sri Lanka","Sundajska":"Sunda Islands","Madagaskar":"Madagascar","Seszele":"Seychelles","Zielonego Przylądka":"Cape Verde","Kanaryjskie":"Canary Islands","Grenlandia":"Greenland","Kuba":"Cuba","Falklandy":"Falkland Islands","Ziemia Ognista":"Tierra del Fuego","Galapagos":"Galápagos","Ziemia Baffina":"Baffin Island","Nowa Gwinea":"New Guinea","Tasmania":"Tasmania","Nowa Zelandia":"New Zealand","Indochiński":"Indochina","Somalijski":"Horn of Africa","Koreański":"Korean Peninsula","Malajski":"Malay Peninsula","Jukatan":"Yucatán","Labrador":"Labrador","Floryda":"Florida","Wisła":"Vistula","Odra":"Oder","Dunaj":"Danube","Ren":"Rhine","Sekwana":"Seine","Loara":"Loire","Tamiza":"Thames","Ebro":"Ebro","Tyber":"Tiber","Rodan":"Rhône","Dniepr":"Dnieper","Dniestr":"Dniester","Wołga":"Volga","Dźwina":"Dvina","Niemen":"Neman","Jangcy":"Yangtze","Huang He":"Yellow River","Mekong":"Mekong","Indus":"Indus","Ganges":"Ganges","Amur":"Amur","Eufrat":"Euphrates","Tygrys":"Tigris","Ob":"Ob","Jenisej":"Yenisei","Lena":"Lena","Nil":"Nile","Niger":"Niger","Kongo":"Congo","Zambezi":"Zambezi","Missisipi":"Mississippi","Missouri":"Missouri","Kolorado":"Colorado","Mackenzie":"Mackenzie","Jukon":"Yukon","Amazonka":"Amazon","Parana":"Paraná","Murray":"Murray","Darling":"Darling","Bałaton":"Lake Balaton","Onega":"Lake Onega","Ładoga":"Lake Ladoga","Wener":"Lake Vänern","Wetter":"Lake Vättern","Bajkał":"Lake Baikal","Bałchasz":"Lake Balkhash","Aralskie":"Aral Sea","Kaspijskie":"Caspian Sea","Wiktorii":"Lake Victoria","Tanganika":"Lake Tanganyika","Malawi":"Lake Malawi","Czad":"Lake Chad","Czadu":"Lake Chad","Górne":"Lake Superior","Huron":"Lake Huron","Michigan":"Lake Michigan","Erie":"Lake Erie","Ontario":"Lake Ontario","Wielkie Jezioro Niedźwiedzie":"Great Bear Lake","Wielkie Jezioro Niewolnicze":"Great Slave Lake","Winnipeg":"Lake Winnipeg","Maracaibo":"Lake Maracaibo","Titicaca":"Lake Titicaca","Eyre":"Lake Eyre","Torrens":"Lake Torrens","Sahara":"Sahara","Kalahari":"Kalahari","Namib":"Namib","Arabskie":"Arabian Desert","Wielka Pustynia Piaszczysta":"Great Sandy Desert","Wielka Pustynia Wiktorii":"Great Victoria Desert","Pustynia Gibsona":"Gibson Desert","Simpsona":"Simpson Desert","Nullarbor":"Nullarbor Plain","Wielka Kotlina":"Great Basin","Wielki Basen Artezyjski":"Great Artesian Basin","Barkly":"Barkly Tableland","Ujście La Plata":"Río de la Plata","Indyjski":"Indian Ocean","Koralowe":"Coral Sea","Tasmana":"Tasman Sea","Karaibskie":"Caribbean Sea","Czerwone":"Red Sea","Ochockie":"Sea of Okhotsk","Żółte":"Yellow Sea","Południowochińskie":"South China Sea","Wschodniochińskie":"East China Sea","Wielka Kotlina":"Great Basin"};
function gn(pl){return S.lang==='en'?(GN[pl]||pl):pl;}


const SB_URL='https://psvdhsjjiesojhkaeclx.supabase.co';
const SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzdmRoc2pqaWVzb2poa2FlY2x4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0NTA0NzMsImV4cCI6MjA4NzAyNjQ3M30.6krKpIGWOadh56_Gi1RYCS-BFvIW0DYZ-D5qJbgIIbY';
const sb=supabase.createClient(SB_URL,SB_KEY);

async function initAuth(){
  const{data:{session}}=await sb.auth.getSession();
  if(session) S.user=session.user;
  sb.auth.onAuthStateChange((ev,session)=>{
    if(ev==='INITIAL_SESSION')return; // handled by getSession above
    S.user=session?.user||null;
    S.stats=null;S.history=null;
    if(typeof RR==='function'){
      let activeViews=['svgame','mpgame','quiz','mpcountdown','mpsearch'];
      if(!activeViews.includes(S.v))RR();
    }
  });
}
async function loginGoogle(){
  let redirectUrl=window.location.origin+window.location.pathname;
  await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirectUrl}});
}
async function logout(){await sb.auth.signOut();S.user=null;S.stats=null;S.history=null;S.menuOpen=false;S.nickname='Anonim';goPage('index.html');}
async function loadNickname(){
  if(!S.user)return;
  const{data}=await sb.from('user_profiles').select('nickname').eq('user_id',S.user.id).single();
  if(data&&data.nickname){S.nickname=data.nickname;S._hasNick=true;}
  else{S._hasNick=false;}
}
async function saveNickname(nick){
  if(!S.user||!nick.trim())return{ok:false,err:'empty'};
  nick=nick.trim().substring(0,20);
  if(nick.length<3)return{ok:false,err:'short'};
  // Check weekly limit (skip for first-time nick setup)
  if(S._hasNick){
    const{data:profile}=await sb.from('user_profiles').select('updated_at').eq('user_id',S.user.id).maybeSingle();
    if(profile&&profile.updated_at){
      let lastChange=new Date(profile.updated_at);
      let daysSince=(Date.now()-lastChange.getTime())/(1000*60*60*24);
      if(daysSince<7)return{ok:false,err:'cooldown',days:Math.ceil(7-daysSince)};
    }
  }
  // Check uniqueness
  const{data:existing}=await sb.from('user_profiles').select('user_id').eq('nickname',nick).neq('user_id',S.user.id).limit(1);
  if(existing&&existing.length>0)return{ok:false,err:'taken'};
  const{error}=await sb.from('user_profiles').upsert({user_id:S.user.id,nickname:nick,updated_at:new Date().toISOString()});
  if(!error){S.nickname=nick;S._hasNick=true;}
  return error?{ok:false,err:'db'}:{ok:true};
}
async function checkNickUnique(nick){
  if(!nick||nick.length<3)return false;
  const{data}=await sb.from('user_profiles').select('user_id').eq('nickname',nick).limit(1);
  if(!data)return true;
  if(data.length===0)return true;
  if(data.length===1&&S.user&&data[0].user_id===S.user.id)return true;
  return false;
}
async function loadLeaderboard(setId){
  const{data}=await sb.from('quiz_results').select('user_id,time_seconds,created_at').eq('set_id',setId).eq('is_perfect',true).not('time_seconds','is',null).order('time_seconds',{ascending:true}).limit(5);
  if(!data||!data.length)return[];
  const uids=[...new Set(data.map(r=>r.user_id))];
  const{data:profiles}=await sb.from('user_profiles').select('user_id,nickname').in('user_id',uids);
  const nickMap={};if(profiles)profiles.forEach(p=>nickMap[p.user_id]=p.nickname);
  return data.map(r=>({uid:r.user_id,nick:nickMap[r.user_id]||'Anonim',time:r.time_seconds}));
}
function fmtTime(s){if(!s&&s!==0)return'--';let m=Math.floor(s/60);let sec=s%60;return m>0?`${m}:${String(sec).padStart(2,'0')}`:`${sec}s`;}
function startTimer(){S.timerStart=Date.now();if(S.timerInterval)clearInterval(S.timerInterval);S.timerInterval=setInterval(()=>{let el=document.getElementById('qtimer');if(el){let elapsed=Math.floor((Date.now()-S.timerStart)/1000);el.textContent=fmtTime(elapsed);}},500);}
function stopTimer(){if(S.timerInterval){clearInterval(S.timerInterval);S.timerInterval=null;}return S.timerStart?Math.floor((Date.now()-S.timerStart)/1000):null;}
async function saveResult(sid,sn,cont,sc,tot,isR,wi,timeSec,isPerfect){
  if(!S.user)return;
  // Save the result
  await sb.from('quiz_results').insert({user_id:S.user.id,set_id:sid,set_name:sn,continent:cont,score:sc,total:tot,percentage:Math.round((sc/tot)*100),mistakes:tot-sc,is_retry:isR||false,wrong_items:wi||[],time_seconds:timeSec||null,is_perfect:isPerfect||false});
  // If perfect: keep only the best time for this user+set, delete worse ones
  if(isPerfect&&timeSec){
    const{data:all}=await sb.from('quiz_results').select('id,time_seconds').eq('user_id',S.user.id).eq('set_id',sid).eq('is_perfect',true).not('time_seconds','is',null).order('time_seconds',{ascending:true});
    if(all&&all.length>1){
      // Keep the best (first), delete the rest
      let toDelete=all.slice(1).map(r=>r.id);
      if(toDelete.length)await sb.from('quiz_results').delete().in('id',toDelete);
    }
  }
}
async function loadStats(){
  if(!S.user)return;
  const{data}=await sb.from('quiz_results').select('*').eq('user_id',S.user.id).order('created_at',{ascending:false});
  if(data){S.history=data;let n=data.filter(r=>!r.is_retry);let t=n.length;let avg=t?Math.round(n.reduce((a,r)=>a+r.percentage,0)/t):0;let best=t?Math.max(...n.map(r=>r.percentage)):0;let rc=data.filter(r=>r.is_retry).length;S.stats={totalTests:t,avgPct:avg,bestPct:best,retryCount:rc};}
  // Also load SV stats
  const{data:sv}=await sb.from('sv_results').select('*').eq('user_id',S.user.id).order('created_at',{ascending:false});
  S.svHistory=sv||[];
  if(sv&&sv.length){
    let games=sv.length;
    let totalPts=sv.reduce((a,r)=>a+(r.score||0),0);
    let avgPts=Math.round(totalPts/games);
    let bestPts=Math.max(...sv.map(r=>r.score||0));
    let totalRounds=sv.reduce((a,r)=>a+(r.rounds||0),0);
    let wins=sv.filter(r=>r.is_win).length;
    let mpGames=sv.filter(r=>r.game_type==='mp').length;
    let soloGames=sv.filter(r=>r.game_type==='solo').length;
    S.svStats={games,totalPts,avgPts,bestPts,totalRounds,wins,mpGames,soloGames};
  }else{S.svStats={games:0,totalPts:0,avgPts:0,bestPts:0,totalRounds:0,wins:0,mpGames:0,soloGames:0};}
  // Also load PM stats (non-blocking)
  try{await pmLoadStats();}catch(e){S.pmHistory=[];}
}

async function saveSvResult(opts){
  if(!S.user)return;
  try{
    await sb.from('sv_results').insert({
      user_id:S.user.id,
      game_type:opts.type||'solo',
      mode:opts.mode||'all',
      rounds:opts.rounds||0,
      score:opts.score||0,
      max_score:opts.maxScore||0,
      percentage:opts.maxScore?Math.round((opts.score/opts.maxScore)*100):0,
      round_details:opts.details||[],
      is_win:opts.isWin||false,
      opponent:opts.opponent||null
    });
  }catch(e){console.error('saveSvResult err',e);}
}
function toggleMenu(){S.menuOpen=!S.menuOpen;let m=document.getElementById('umenu');if(m)m.classList.toggle('show',S.menuOpen);}
function closeMenu(){S.menuOpen=false;let m=document.getElementById('umenu');if(m)m.classList.remove('show');}
document.addEventListener('click',e=>{if(!e.target.closest('.lusr')&&!e.target.closest('.lumenu'))closeMenu();});

function shuf(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function hav(a,b,c,d){let R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180,s=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return R*2*Math.atan2(Math.sqrt(s),Math.sqrt(1-s));}

const GSVG=`<svg viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`;

function setLang(l){S.lang=l;localStorage.setItem('gvLang',l);if(typeof injectWnewBanner==='function')injectWnewBanner();if(typeof injectBugButton==='function')injectBugButton();if(typeof RR==='function')RR();}
// Restore lang from localStorage
try{let sl=localStorage.getItem('gvLang');if(sl)S.lang=sl;}catch(e){}
function requireLogin(returnTo){
  if(S.user)return true;
  let ret=returnTo||window.location.pathname.split('/').pop()||'index.html';
  goPage('auth.html',{return:ret});
  return false;
}

// Multi-page navigation — resolve to /pages/ if needed
function goPage(page,params){
  let base=window.location.pathname;
  let url=page;
  // If we're at root or outside /pages/, prefix with pages/
  if(!base.includes('/pages/'))url='pages/'+page;
  if(params){let qs=new URLSearchParams(params).toString();url+='?'+qs;}
  window.location.href=url;
}

// RR() is now page-specific — defined in each page's script

const CHANGELOG={
  version:'Beta 1.8',
  items:[
    {tag:'new',text:{pl:'Architektura multi-page — każdy tryb na osobnej stronie, szybsze ładowanie',en:'Multi-page architecture — each mode on a separate page, faster loading'}},
    {tag:'new',text:{pl:'Nowy navbar z ikonkami SVG — szybka nawigacja między trybami',en:'New navbar with SVG icons — quick navigation between modes'}},
    {tag:'new',text:{pl:'System ikon SVG — wszystkie emoji zastąpione czystymi ikonkami w stylu marki',en:'SVG icon system — all emoji replaced with clean brand-style icons'}},
    {tag:'new',text:{pl:'Odświeżony design — cieplejsza paleta kolorów, nowe przyciski, glass morphism',en:'Refreshed design — warmer color palette, new buttons, glass morphism'}},
    {tag:'change',text:{pl:'Cieplejsze odcienie złota i powierzchni w całej aplikacji',en:'Warmer gold and surface tones across the entire app'}},
    {tag:'change',text:{pl:'Przyciski z micro-interactions — hover, active, spring easing',en:'Buttons with micro-interactions — hover, active, spring easing'}},
    {tag:'change',text:{pl:'Kompaktowe menu użytkownika w navbarze',en:'Compact user menu in navbar'}},
    {tag:'change',text:{pl:'Lepsze rozmieszczenie treści — brak nachodzenia navbara na zawartość',en:'Better content spacing — no navbar overlapping content'}},
    {tag:'fix',text:{pl:'Naprawiony redirect loop przy wchodzeniu w quiz z map fizycznych',en:'Fixed redirect loop when entering quiz from physical maps'}},
    {tag:'fix',text:{pl:'Naprawiony flash ekranu logowania przy nawigacji między stronami',en:'Fixed login screen flash when navigating between pages'}},
    {tag:'fix',text:{pl:'Naprawione nakładanie się PL/EN na logo w navbarze',en:'Fixed PL/EN overlapping logo in navbar'}},
    {tag:'fix',text:{pl:'Naprawione brakujące funkcje (accountPill) powodujące czarny ekran',en:'Fixed missing functions (accountPill) causing black screen'}},
    {tag:'fix',text:{pl:'Usunięte zduplikowane deklaracje zmiennych w mapach politycznych i multiplayer',en:'Removed duplicate variable declarations in political maps and multiplayer'}}
  ]
};

let _wnewOpen=false;
function toggleWnew(){
  _wnewOpen=!_wnewOpen;
  let p=document.getElementById('wnewPanel'),o=document.getElementById('wnewOverlay');
  if(p)p.classList.toggle('open',_wnewOpen);
  if(o)o.classList.toggle('open',_wnewOpen);
  if(_wnewOpen)localStorage.setItem('gvLastSeen',CHANGELOG.version);
}
function injectWnewBanner(){
  // Remove old ones if re-injecting (language change)
  ['wnewTrigger','wnewOverlay','wnewPanel'].forEach(id=>{let el=document.getElementById(id);if(el)el.remove();});
  let pl=S.lang!=='en';
  let unseen=localStorage.getItem('gvLastSeen')!==CHANGELOG.version;
  let dot=unseen?'<div style="position:absolute;top:6px;left:2px;width:7px;height:7px;border-radius:50%;background:#e05c6c"></div>':'';
  let trig=document.createElement('div');trig.id='wnewTrigger';trig.className='wnew-trigger';trig.onclick=toggleWnew;
  trig.innerHTML=`${dot}${pl?'Co nowego?':'What\'s new?'}`;
  document.body.appendChild(trig);

  let ov=document.createElement('div');ov.id='wnewOverlay';ov.className='wnew-overlay';ov.onclick=toggleWnew;
  document.body.appendChild(ov);

  let tagLabel={new:pl?'NOWOŚĆ':'NEW',fix:pl?'NAPRAWA':'FIX',change:pl?'ZMIANA':'CHANGE'};
  let tagCls={new:'wnew-tag-new',fix:'wnew-tag-fix',change:'wnew-tag-change'};
  let items=CHANGELOG.items.map(it=>`<div class="wnew-item"><span class="wnew-item-tag ${tagCls[it.tag]}">${tagLabel[it.tag]}</span><div class="wnew-item-text">${it.text[pl?'pl':'en']}</div></div>`).join('');
  let pan=document.createElement('div');pan.id='wnewPanel';pan.className='wnew-panel';
  pan.innerHTML=`<button class="wnew-close" onclick="toggleWnew()">✕</button><div class="wnew-ver">${CHANGELOG.version}</div><div class="wnew-title">${pl?'Co nowego?':'What\'s new?'}</div>${items}`;
  document.body.appendChild(pan);
}

let _bugOpen=false;
function toggleBug(){
  _bugOpen=!_bugOpen;
  let p=document.getElementById('bugPanel'),o=document.getElementById('bugOverlay');
  if(p)p.classList.toggle('open',_bugOpen);
  if(o)o.classList.toggle('open',_bugOpen);
}
async function submitBug(){
  let txt=document.getElementById('bugText')?.value?.trim();
  let cat=document.getElementById('bugCat')?.value||'other';
  if(!txt)return;
  let btn=document.getElementById('bugSend');
  if(btn){btn.disabled=true;btn.textContent='...';}
  try{
    await sb.from('bug_reports').insert({
      user_id:S.user?.id||null,nickname:S.nickname||null,category:cat,message:txt,
      page:window.location.pathname,user_agent:navigator.userAgent,created_at:new Date().toISOString()
    });
    let panel=document.getElementById('bugPanel');
    if(panel)panel.innerHTML='<div class="bug-sent">✓ '+(S.lang==='en'?'Thanks! Report sent.':'Dziękujemy! Zgłoszenie wysłane.')+'</div>';
    setTimeout(()=>toggleBug(),1500);
  }catch(e){if(btn){btn.disabled=false;btn.textContent=S.lang==='en'?'Send':'Wyślij';}}
}
function injectBugButton(){
  ['bugTrigger','bugOverlay','bugPanel'].forEach(id=>{let el=document.getElementById(id);if(el)el.remove();});
  _bugOpen=false;
  let pl=S.lang!=='en';
  let trig=document.createElement('button');trig.id='bugTrigger';trig.className='bug-trigger';
  trig.onclick=toggleBug;trig.innerHTML=ICONS.bug;trig.title=pl?'Zgłoś błąd':'Report a bug';
  document.body.appendChild(trig);

  let ov=document.createElement('div');ov.id='bugOverlay';ov.className='bug-overlay';ov.onclick=toggleBug;
  document.body.appendChild(ov);

  let pan=document.createElement('div');pan.id='bugPanel';pan.className='bug-panel';
  pan.innerHTML=`<div class="bug-title">${pl?'Zgłoś błąd':'Report a bug'}</div>
<select class="bug-select" id="bugCat">
<option value="bug">${pl?'🔴 Błąd / Glitch':'🔴 Bug / Glitch'}</option>
<option value="ui">${pl?'🎨 Problem z wyglądem':'🎨 UI Issue'}</option>
<option value="idea">${pl?'💡 Sugestia / Pomysł':'💡 Suggestion / Idea'}</option>
<option value="other">${pl?'📝 Inne':'📝 Other'}</option>
</select>
<textarea class="bug-textarea" id="bugText" placeholder="${pl?'Opisz problem lub sugestię...':'Describe the issue or suggestion...'}" maxlength="1000"></textarea>
<button class="bug-send" id="bugSend" onclick="submitBug()">${pl?'Wyślij':'Send'}</button>`;
  document.body.appendChild(pan);
}

// ══════════════════════════════════════════
// POLITICAL MAPS ENGINE
// ══════════════════════════════════════════
const PM_GEOJSON_URL='https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const GV_SFX={
  correct:'sounds/correct.mp3',
  wrong:'sounds/wrong.mp3'
};
let _sfxEnabled=localStorage.getItem('gvSfx')!=='off';
let _sfxVolume=parseFloat(localStorage.getItem('gvSfxVol')||'0.5');
let _sfxCache={};
function sfx(name){
  if(!_sfxEnabled||!GV_SFX[name])return;
  try{
    if(!_sfxCache[name]){_sfxCache[name]=new Audio(GV_SFX[name]);_sfxCache[name].volume=_sfxVolume;}
    let a=_sfxCache[name];
    a.volume=_sfxVolume;
    a.currentTime=0;
    a.play().catch(()=>{});
  }catch(e){}
}
function sfxToggle(v){_sfxEnabled=v;localStorage.setItem('gvSfx',v?'on':'off');}
function sfxSetVol(v){_sfxVolume=v;localStorage.setItem('gvSfxVol',v);Object.values(_sfxCache).forEach(a=>a.volume=v);}

function loadingGlobe(text){
  return `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:var(--bg)">
<div style="text-align:center">
<div style="position:relative;width:120px;height:120px;margin:0 auto 20px">
<div class="globe-ring"></div>
<div class="globe"><div class="globe-line gl1"></div><div class="globe-line gl2"></div><div class="globe-line gl3"></div></div>
<div class="orbit-text"><svg viewBox="0 0 220 220"><defs><path id="lcp" d="M110,110 m-98,0 a98,98 0 1,1 196,0 a98,98 0 1,1 -196,0"/></defs><text><textPath href="#lcp">GEOVOX · GEOVOX · GEOVOX · </textPath></text></svg></div>
</div>
<div style="font-family:var(--mono);font-size:12px;color:var(--gold);letter-spacing:1px" id="svLoadTxt">${text}</div>
</div></div>`;
}


let presenceChannel=null;
let onlineCount=0;
function initPresence(){
  if(presenceChannel)return;
  presenceChannel=sb.channel('online-users',{config:{presence:{key:Math.random().toString(36).substr(2,9)}}});
  presenceChannel.on('presence',{event:'sync'},()=>{
    let state=presenceChannel.presenceState();
    onlineCount=Object.keys(state).length;
    let el=document.getElementById('onlineCount');
    if(el)el.textContent=onlineCount;
  });
  presenceChannel.subscribe(async(status)=>{
    if(status==='SUBSCRIBED'){
      await presenceChannel.track({online_at:new Date().toISOString()});
    }
  });
}
initPresence();

// Auth mode — declared in auth.html page script
// let _authMode='register'; // moved to auth.html to avoid duplicate

// Common splash screen HTML
function splashHtml(){
  return `<div id="splash" class="splash">
<div class="splash-inner">
<div class="globe-ring"></div>
<div class="globe"><div class="globe-line gl1"></div><div class="globe-line gl2"></div><div class="globe-line gl3"></div></div>
<div class="orbit-text"><svg viewBox="0 0 220 220"><defs><path id="cp" d="M110,110 m-98,0 a98,98 0 1,1 196,0 a98,98 0 1,1 -196,0"/></defs><text><textPath href="#cp">GEOVOX · GEOVOX · GEOVOX · </textPath></text></svg></div>
</div></div>`;
}

// Dismiss splash
function dismissSplash(){
  setTimeout(()=>{let sp=document.getElementById('splash');if(sp)sp.classList.add('out');setTimeout(()=>{if(sp)sp.remove();if(typeof injectWnewBanner==='function')injectWnewBanner();if(typeof injectBugButton==='function')injectBugButton();let landing=document.querySelector('.landing');if(landing)landing.classList.add('land-revealed');},600);},1500);
}

// Common navbar for app pages
function appNav(activePage){
  let pl=S.lang!=='en';
  let links=[
    {id:'home',href:'home.html',icon:'globe',label:pl?'Fizyczne':'Physical'},
    {id:'streetvox',href:'streetvox.html',icon:'streetview',label:'StreetVox'},
    {id:'political',href:'political.html',icon:'flag',label:pl?'Polityczne':'Political'},
    {id:'georoz',href:'georoz.html',icon:'book',label:pl?'Geo Roz.':'Adv. Geo'},
    {id:'profile',href:'profile.html',icon:'chart',label:pl?'Profil':'Profile'},
  ];
  let navLinks=links.map(l=>`<a class="nav-item${activePage===l.id?' nav-active':''}" onclick="goPage('${l.href}')">${icon(l.icon,'18px')}<span>${l.label}</span></a>`).join('');
  let langSw=`<div class="lang-sw"><button class="${S.lang==='pl'?'la':''}" onclick="setLang('pl')">PL</button><button class="${S.lang==='en'?'la':''}" onclick="setLang('en')">EN</button></div>`;
  let rightSide='';
  if(S.user){
    let av=S.user.user_metadata?.avatar_url||'';
    let dispName=S.nickname||S.user.user_metadata?.full_name?.split(' ')[0]||'User';
    rightSide=`<div class="nav-right-group">${langSw}<div class="g-account"><div class="lusr lusr-sm" onclick="toggleMenu()"><img src="${av}" alt="" referrerpolicy="no-referrer"><span class="un">${dispName}</span></div><div class="lumenu" id="umenu"><button onclick="goPage('profile.html')">${icon('chart','14px')} ${t('myStats')}</button><button onclick="goPage('friends.html')">${icon('users','14px')} ${t('frTitle')}</button><button onclick="goPage('profile.html?tab=settings')">${icon('gear','14px')} ${t('sett')}</button><button class="lo" onclick="logout()">${icon('logout','14px')} ${t('logout')}</button></div></div></div>`;
  }else{
    rightSide=`<div class="nav-right-group">${langSw}<button class="llog-styled" onclick="goPage('auth.html')">${GSVG}<span>${pl?'Dołącz':'Join'}</span></button></div>`;
  }
  return `<nav class="app-nav">
  <div class="app-nav-left">
    <div class="app-nav-logo" onclick="goPage('index.html')"><span class="w">GEO</span><span class="g">VOX</span></div>
    <div class="app-nav-sep"></div>
    <div class="app-nav-links">${navLinks}</div>
  </div>
  ${rightSide}
</nav>`;
}

// Account pill (used in game screens with their own nav)
function accountPill(){
  if(!S.user)return `<div style="display:flex;align-items:center;gap:8px">${gearInline()}</div>`;
  let av=S.user.user_metadata?.avatar_url||'';
  let nm=S.nickname||(S.user.user_metadata?.full_name||'').split(' ')[0]||'';
  return `<div style="display:flex;align-items:center;gap:8px">${gearInline()}<div class="g-account"><div class="lusr" onclick="toggleGMenu()"><img src="${av}" alt="" referrerpolicy="no-referrer"><div><div class="un">${nm}</div></div></div><div class="lumenu" id="gmenu"><button onclick="goPage('profile.html')">${icon('chart','14px')} ${t('myStats')}</button><button onclick="goPage('friends.html')">${icon('users','14px')} ${t('frTitle')}</button><button onclick="goPage('profile.html?tab=settings')">${icon('gear','14px')} ${t('sett')}</button><button class="lo" onclick="logout()">${icon('logout','14px')} ${t('logout')}</button></div></div></div>`;
}
let _gmOpen=false;
function toggleGMenu(){_gmOpen=!_gmOpen;let m=document.getElementById('gmenu');if(m)m.classList.toggle('show',_gmOpen);}
function closeGMenu(){_gmOpen=false;let m=document.getElementById('gmenu');if(m)m.classList.remove('show');}
document.addEventListener('click',e=>{if(_gmOpen&&!e.target.closest('.g-account'))closeGMenu();});

// Init common page setup
async function initPage(){
  try{
    await initAuth();
    if(S.user)await loadNickname().catch(()=>{});
    initPresence();
  }catch(e){console.error('initPage error:',e);}
}
