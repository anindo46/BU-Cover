/* Cover Page Maker - live stats (online now + total PDF/Word exports)
   Firebase Realtime Database via REST. No SDK needed.
   Exposes window.buTrackExport('pdf' | 'docx'). */
(function(){
'use strict';

var FB = {
  /* If your database is not in the US region, copy the exact URL from the Firebase console, e.g.
     https://anonymous-1ba39-default-rtdb.asia-southeast1.firebasedatabase.app */
  url:  'https://anonymous-1ba39-default-rtdb.firebaseio.com',
  win:  100000,   /* a visitor counts as online if seen in the last 100 s */
  beat: 30000,    /* heartbeat every 30 s */
  poll: 20000     /* refresh numbers every 20 s */
};

function $(s){ return document.querySelector(s); }
function shortNum(n){
  n = +n; if(!isFinite(n) || n < 0) return '0';
  if(n < 1000) return String(Math.floor(n));
  if(n < 10000) return (Math.floor(n/100)/10).toFixed(1).replace(/\.0$/,'') + 'K';
  if(n < 1000000) return Math.floor(n/1000) + 'K';
  return (Math.floor(n/100000)/10).toFixed(1).replace(/\.0$/,'') + 'M';
}

/* ---------- inject CSS ---------- */
var css = ''
 + '.ucount .dot{width:8px;height:8px;border-radius:50%;background:#3ddc84;flex:none;box-shadow:0 0 0 0 rgba(61,220,132,.6);animation:bupulse 2s infinite}'
 + '@keyframes bupulse{70%{box-shadow:0 0 0 7px rgba(61,220,132,0)}100%{box-shadow:0 0 0 0 rgba(61,220,132,0)}}'
 + '@media (prefers-reduced-motion:reduce){.ucount .dot{animation:none}}'
 + '@media (max-width:560px){.top{gap:6px}.ucount{padding:0 8px;gap:4px}}'
 + '@media (max-width:400px){#expStat{display:none}}';
var st = document.createElement('style');
st.textContent = css;
document.head.appendChild(st);

/* ---------- inject pills (existing #ucount is kept as is) ---------- */
var users = $('#ucount');
if(!users || !users.parentNode) return;

var onl = document.createElement('div');
onl.className = 'ucount'; onl.id = 'onlineStat'; onl.hidden = true;
onl.title = 'People using this tool right now';
onl.innerHTML = '<span class="dot" aria-hidden="true"></span><b id="onlineN">0</b><span class="ul">online</span>';
users.parentNode.insertBefore(onl, users);

var exp = document.createElement('div');
exp.className = 'ucount'; exp.id = 'expStat'; exp.hidden = true;
exp.title = 'PDF and Word files downloaded';
exp.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 21h14"/></svg><b id="expN">0</b><span class="ul">exports</span>';
users.parentNode.insertBefore(exp, users.nextSibling);

/* ---------- Firebase helpers ---------- */
var sid = (function(){
  var k = 'bu-cover-maker:sid', s = null;
  try{ s = sessionStorage.getItem(k); }catch(e){}
  if(!s){
    s = Date.now().toString(36) + Math.random().toString(36).slice(2,10);
    try{ sessionStorage.setItem(k, s); }catch(e){}
  }
  return s;
})();
var off = 0, alive = false;

function url(path, qs){ return FB.url + '/stats/' + path + '.json' + (qs || ''); }
function call(path, method, body, qs){
  var ctl = window.AbortController ? new AbortController() : null;
  var tm = setTimeout(function(){ if(ctl) ctl.abort(); }, 8000);
  return fetch(url(path, qs), {
    method: method || 'GET',
    body: body == null ? undefined : JSON.stringify(body),
    cache: 'no-store',
    signal: ctl ? ctl.signal : undefined
  }).then(function(r){
    clearTimeout(tm);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
}
function byValue(){ return '?orderBy=' + encodeURIComponent('"$value"'); }

function beat(){
  return call('online/' + sid, 'PUT', { '.sv': 'timestamp' }).then(function(ts){
    if(typeof ts === 'number'){ off = ts - Date.now(); alive = true; }
  }).catch(function(){});
}
function showOnline(){
  var from = Date.now() + off - FB.win;
  call('online', 'GET', null, byValue() + '&startAt=' + from).then(function(o){
    var n = o ? Object.keys(o).length : 0;
    if(alive && n < 1) n = 1;
    $('#onlineN').textContent = shortNum(n);
    onl.title = n + (n === 1 ? ' person is' : ' people are') + ' using this tool right now';
    onl.hidden = false;
  }).catch(function(){});
}
function showExports(){
  call('exports', 'GET').then(function(o){
    var p = Math.max(0, +(o && o.pdf) || 0), w = Math.max(0, +(o && o.docx) || 0);
    $('#expN').textContent = shortNum(p + w);
    exp.title = (p + w).toLocaleString('en-US') + ' files downloaded (PDF: ' + p.toLocaleString('en-US') + ', Word: ' + w.toLocaleString('en-US') + ')';
    exp.hidden = false;
  }).catch(function(){});
}
function cleanup(){
  var to = Date.now() + off - 600000;
  call('online', 'GET', null, byValue() + '&endAt=' + to + '&limitToFirst=20').then(function(o){
    if(!o) return;
    var u = {}; Object.keys(o).forEach(function(k){ u[k] = null; });
    if(Object.keys(u).length) return call('online', 'PATCH', u);
  }).catch(function(){});
}
function refresh(){ showOnline(); showExports(); }

window.buTrackExport = function(kind){
  try{
    var o = {}; o[kind === 'pdf' ? 'pdf' : 'docx'] = { '.sv': { increment: 1 } };
    call('exports', 'PATCH', o).then(showExports).catch(function(){});
  }catch(e){}
};

/* ---------- start ---------- */
if(!window.fetch) return;
beat().then(function(){ refresh(); if(Math.random() < 0.2) cleanup(); });
setInterval(beat, FB.beat);
setInterval(function(){ if(!document.hidden) refresh(); }, FB.poll);
document.addEventListener('visibilitychange', function(){ if(!document.hidden) beat().then(refresh); });
window.addEventListener('pageshow', function(e){ if(e.persisted) beat().then(refresh); });
window.addEventListener('pagehide', function(){
  try{ fetch(url('online/' + sid), { method:'DELETE', keepalive:true }); }catch(e){}
});
})();
