/* Add before </body>, after the main script. */
(function(){
'use strict';
if(window.__BUX) return;
window.__BUX = true;
var REPORT_TO = 'anindo.glm@gmail.com';   /* "wrong designation" reports go here */
var W3F_KEY = 'ab6728ba-7871-4730-ad51-83a13b5339db';   /* web3forms.com access key (safe to be public) */
var UPDATED = window.BU_TEACHERS_UPDATED || 'December 2026';
var WARN_FIT = 0.7, EMU = 9525, PW = 793.7;
var $ = function(s,r){ return (r||document).querySelector(s); };
var all = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

/* ---------- layout fixes (preview, print and PDF) ---------- */
var st = document.createElement('style');
st.textContent =
 '.page .t-title{overflow-wrap:break-word;word-break:normal;text-wrap:balance}'+
 '.page .p-n{overflow-wrap:break-word;line-height:1.3}'+
 '.page .tpl-classic .two{grid-template-columns:minmax(0,1fr) .06em minmax(0,1fr)}'+
 '.page .cards,.page .legs,.page .m-two,.page .x-two{grid-template-columns:repeat(2,minmax(0,1fr))}'+
 '.page .mem:has(tr:nth-child(6)) td{padding-top:.14em;padding-bottom:.14em;font-size:.92em;line-height:1.2}'+
 '.page .mem:has(tr:nth-child(9)) td{padding-top:.05em;padding-bottom:.05em;font-size:.84em}'+
 '.cw{padding:8px 14px;font-size:13px;background:#fff4d6;color:#6b4a00;border-bottom:1px solid #e5c56b}'+
 '.cw.bad{background:#fdeaea;color:#9b1c15;border-color:#e6b3b0}'+
 '.tnote{font-size:12.5px;margin:0 0 10px;color:#5d6578}.tnote.leave{color:#8a5200;font-weight:600}';
document.head.appendChild(st);

/* ---------- small-text and overflow warnings ---------- */
var warn = document.createElement('div'); warn.hidden = true; warn.setAttribute('role','status');
$('.stoolbar').after(warn);
function checkFit(){
  var page = $('#pageScale .page'), box = page && $('[data-fit]', page);
  if(!box || !box.clientHeight) return;
  var fit = parseFloat(page.style.getPropertyValue('--fit')) || 1;
  var over = box.scrollHeight > box.clientHeight + 1;
  warn.hidden = !over && fit >= WARN_FIT;
  warn.className = 'cw' + (over ? ' bad' : '');
  warn.textContent = over ? 'Content does not fit on one A4 page and will be cut off. Shorten the title or remove some entries.'
    : 'Text was shrunk to ' + Math.round(fit*100) + '% to fit. It may be hard to read when printed.';
}
new MutationObserver(checkFit).observe($('#pageScale'), {childList:true});
if(window.ResizeObserver) new ResizeObserver(checkFit).observe($('#sscroll'));

/* ---------- report / suggestion form ---------- */
st.textContent +=
 '.fb-open{width:100%;margin-top:14px}'+
 '.fb-back{position:fixed;inset:0;z-index:90;background:rgba(23,32,58,.5);display:flex;align-items:center;justify-content:center;padding:14px}'+
 '.fb-back[hidden]{display:none}'+
 '.fb{background:#fff;color:var(--ink);border-radius:14px;padding:18px;width:100%;max-width:440px;max-height:100%;overflow:auto}'+
 '.fb h2{margin:0 0 12px;font-size:17px;color:var(--navy)}'+
 '.fb textarea{height:130px;padding:10px 12px;resize:vertical;font-size:16px}'+
 '.fb input,.fb select{font-size:16px}'+
 '.fb .hp{position:absolute;left:-9999px}'+
 '.fb-msg{font-size:13.5px;margin:0 0 10px;min-height:1em}'+
 '.fb-act{display:flex;justify-content:flex-end;gap:8px}';
var opener = document.createElement('button');
opener.type = 'button'; opener.className = 'btn fb-open'; opener.textContent = 'Report a problem or suggest something';
var credit = $('#pane-details .credit');
if(credit) credit.before(opener); else $('#pane-details').appendChild(opener);
var back = document.createElement('div'); back.className = 'fb-back'; back.hidden = true;
back.innerHTML = '<div class="fb" role="dialog" aria-modal="true" aria-labelledby="fbH"><h2 id="fbH">Report or suggestion</h2>'
  + '<label class="fld"><span class="l">Type</span><select id="fbType"><option>Problem</option><option>Suggestion</option><option>Wrong designation</option></select></label>'
  + '<label class="fld"><span class="l">Message</span><textarea id="fbText" maxlength="2000"></textarea></label>'
  + '<label class="fld"><span class="l">Your email <em>(optional, for a reply)</em></span><input type="text" id="fbMail" inputmode="email" autocomplete="email"></label>'
  + '<input type="text" class="hp" id="fbHoney" tabindex="-1" autocomplete="off" aria-hidden="true">'
  + '<p class="fb-msg" id="fbMsg" role="status"></p>'
  + '<div class="fb-act"><button type="button" class="btn" id="fbClose">Close</button><button type="button" class="btn primary" id="fbSend">Send</button></div></div>';
document.body.appendChild(back);
var fbType = $('#fbType'), fbText = $('#fbText'), fbMail = $('#fbMail'), fbMsg = $('#fbMsg'), fbSend = $('#fbSend'), lastFocus = null;
function openFeedback(type, text){
  lastFocus = document.activeElement;
  if(type){ fbType.value = type; fbText.value = text || ''; }
  fbMsg.textContent = ''; back.hidden = false; fbText.focus();
}
function closeFeedback(){ back.hidden = true; if(lastFocus && lastFocus.isConnected) lastFocus.focus(); }
opener.onclick = function(){ openFeedback(); };
$('#fbClose').onclick = closeFeedback;
back.addEventListener('click', function(e){ if(e.target === back) closeFeedback(); });
document.addEventListener('keydown', function(e){
  if(back.hidden) return;
  if(e.key === 'Escape') closeFeedback();
  if(e.key === 'Tab'){ /* keep keyboard focus inside the form */
    var f = all('select,textarea,input:not(.hp),button:not([disabled])', back), first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});
fbSend.onclick = function(){
  var text = fbText.value.trim(), mail = fbMail.value.trim();
  if(!text){ fbMsg.textContent = 'Please write a message first.'; fbText.focus(); return; }
  if(mail && !/^\S+@\S+\.\S+$/.test(mail)){ fbMsg.textContent = 'Please check your email address, or leave it empty.'; fbMail.focus(); return; }
  var data = { _subject:'Cover Page Maker: ' + fbType.value, _honey:$('#fbHoney').value, Type:fbType.value, Message:text, Browser:navigator.userAgent };
  if(mail) data.email = mail;
  fbSend.disabled = true; fbMsg.textContent = 'Sending\u2026';
  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function(){ if(ctl) ctl.abort(); }, 15000);
  function viaWeb3Forms(){
    var body = { access_key:W3F_KEY, subject:data._subject, from_name:'Cover Page Maker', Type:data.Type, message:text, Browser:data.Browser, botcheck:data._honey };
    if(mail) body.email = mail;
    return fetch('https://api.web3forms.com/submit', { method:'POST', signal: ctl ? ctl.signal : undefined,
      headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(body) })
      .then(function(r){ return r.json(); })
      .then(function(j){ if(!j.success) throw new Error(j.message); });
  }
  function viaScript(){
    return fetch(window.BU_REPORT_URL, { method:'POST', signal: ctl ? ctl.signal : undefined, headers:{'Content-Type':'text/plain'},
      body:JSON.stringify({ feedback:true, type:fbType.value, message:text, email:mail, browser:navigator.userAgent, honey:data._honey }) })
      .then(function(r){ return r.json(); })
      .then(function(j){ if(!j.ok) throw new Error('not sent'); });
  }
  (window.BU_REPORT_URL ? viaScript().catch(viaWeb3Forms) : viaWeb3Forms())
    .then(function(){ fbText.value = ''; fbMsg.textContent = 'Sent. Thank you.'; })
    .catch(function(err){
      var why = String(err && err.message || '');
      fbMsg.textContent = 'Could not send. ';
      if(window.console) console.warn('Feedback not sent:', why);
      var a = document.createElement('a'); a.textContent = 'Email it instead';
      a.href = 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent(data._subject) + '&body=' + encodeURIComponent(text);
      fbMsg.appendChild(a);
    })
    .then(function(){ clearTimeout(timer); fbSend.disabled = false; });
};

/* ---------- usage report as a card over the page ---------- */
st.textContent +=
 '.rp-back{position:fixed;inset:0;z-index:80;background:rgba(23,32,58,.55);display:flex;align-items:center;justify-content:center;padding:14px}'+
 '.rp{width:100%;max-width:760px;height:100%;max-height:820px;background:#eef1f7;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(10,14,40,.4);animation:rpin .22s ease-out}'+
 '.rp-h{display:flex;align-items:center;gap:12px;padding:12px 14px;background:#1c1a5e;color:#fff}'+
 '.rp-h h2{margin:0;font-size:16px}'+
 '.rp-x{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:99px;background:#fff;color:#1c1a5e;font:600 14px var(--ui);padding:8px 16px 8px 12px;cursor:pointer;transition:transform .15s}'+
 '.rp-x:hover{transform:translateX(-2px)}.rp-x:focus-visible{outline:3px solid #7fe0e1;outline-offset:2px}'+
 '.rp-x svg{width:16px;height:16px}'+
 '.rp iframe{flex:1;width:100%;border:0}'+
 '@keyframes rpin{from{opacity:0;transform:translateY(16px) scale(.97)}}'+
 '@media (prefers-reduced-motion:reduce){.rp{animation:none}}';
var rp = null, rpLink = $('a[href="report.html"]');
function openReport(){
  if(rp) return;
  rp = document.createElement('div'); rp.className = 'rp-back';
  rp.innerHTML = '<div class="rp" role="dialog" aria-modal="true" aria-labelledby="rpH"><div class="rp-h">'
    + '<button type="button" class="rp-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>Back</button>'
    + '<h2 id="rpH">Usage Report</h2></div><iframe title="Usage report" src="report.html?embed=1"></iframe></div>';
  rp.addEventListener('click', function(e){ if(e.target === rp || e.target.closest('.rp-x')) dismissReport(); });
  document.body.appendChild(rp);
  try{ history.pushState({ buReport:1 }, ''); }catch(e){}
  $('.rp-x', rp).focus();
}
function removeReport(){ if(!rp) return; rp.remove(); rp = null; if(rpLink) rpLink.focus(); }
/* going back through history lets the phone's Back button close the card too */
function dismissReport(){ if(history.state && history.state.buReport) history.back(); else removeReport(); }
if(rpLink) rpLink.addEventListener('click', function(e){
  if(e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); openReport();
});
window.addEventListener('popstate', removeReport);
window.addEventListener('message', function(e){ if(rp && e.data === 'bu-report-close') dismissReport(); });
document.addEventListener('keydown', function(e){ if(rp && e.key === 'Escape') dismissReport(); });

/* ---------- roll number -> session and department (e.g. 21GLM 046) ---------- */
function fromRoll(v){
  var m = String(v).match(/^\s*(\d{2})[\s-]*([A-Za-z]{3})(?![A-Za-z])[\s-]*\d/);
  if(!m) return null;
  var code = m[2].toUpperCase();
  return {
    session: (2000 + (+m[1]) - 1) + '-' + m[1],
    dept: (window.BU_DEPARTMENTS || []).some(function(d){ return d.code === code; }) ? code : ''
  };
}
var auto = { session:'', dept:'' };
function isRoll(el){
  if(!el || !el.matches) return false;
  if(el.matches('[data-bind="student.roll"]')) return true;
  return el.matches('#members .mrow[data-i="0"] [data-m="roll"]'); /* group: first member */
}
/* remember what the old roll would give, so correcting a roll also corrects what it filled */
document.addEventListener('focusin', function(e){
  if(isRoll(e.target)) auto = fromRoll(e.target.value) || { session:'', dept:'' };
});
document.addEventListener('input', function(e){
  if(!isRoll(e.target)) return;
  var r = fromRoll(e.target.value); if(!r) return;
  var ses = $('[data-bind="student.session"]'), dep = $('#deptSel');
  /* never replace something the student chose themselves */
  if(!ses.value || ses.value === auto.session){
    if(ses.value !== r.session){ ses.value = r.session; ses.dispatchEvent(new Event('input', { bubbles:true })); }
    auto.session = r.session;
  }
  if(r.dept && (!dep.value || dep.value === auto.dept)){
    if(dep.value !== r.dept){ dep.value = r.dept; dep.dispatchEvent(new Event('change', { bubbles:true })); }
    auto.dept = r.dept;
  }
});

/* ---------- share link: course, teacher, title and design. Never names or rolls ---------- */
var SHARE_TEXT = ['customType','title','expNo','expDate','date','courseTitle','courseCode'];
var SHARE_TYPES = ['assignment','lab','term','project','casestudy','field','presentation','report','other'];
var SHARE_DESIGNS = ['classic','band','side','minimal','panel','split'];
function shareLink(){
  var S = window.__BU.state, o = {};
  SHARE_TEXT.concat(['type','dept','design','theme','c1','c2','font','ts']).forEach(function(k){ o[k] = S[k]; });
  o.teachers = S.teachers;
  var b = btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return location.href.split('#')[0] + '#s=' + b;
}
function applyShared(){
  var m = location.hash.match(/^#s=([\w-]+)$/); if(!m || !window.__BU) return;
  try{ history.replaceState(history.state, '', location.href.split('#')[0]); }catch(e){}
  var o;
  try{ o = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))))); }catch(e){ o = null; }
  var toast = $('#toast');
  function say(t){ toast.textContent = t; toast.classList.add('on'); setTimeout(function(){ toast.classList.remove('on'); }, 5000); }
  if(!o || typeof o !== 'object'){ say('This share link is broken. Ask for it again.'); return; }
  /* a link can be edited by anyone, so every value is checked */
  function str(v){ return typeof v === 'string' ? v.slice(0,300) : ''; }
  function dept(v){ return (window.BU_DEPARTMENTS || []).some(function(d){ return d.code === v; }) ? v : ''; }
  var S = JSON.parse(JSON.stringify(window.__BU.state));
  SHARE_TEXT.forEach(function(k){ S[k] = str(o[k]); });
  if(SHARE_TYPES.indexOf(o.type) >= 0) S.type = o.type;
  if(SHARE_DESIGNS.indexOf(o.design) >= 0) S.design = o.design;
  if(['serif','sans','mix'].indexOf(o.font) >= 0) S.font = o.font;
  ['c1','c2'].forEach(function(k){ if(/^#[0-9a-f]{6}$/i.test(o[k])) S[k] = o[k]; });
  S.theme = str(o.theme);
  if(o.ts >= 85 && o.ts <= 115) S.ts = +o.ts;
  S.dept = dept(o.dept) || S.dept;
  var list = (Array.isArray(o.teachers) ? o.teachers : []).slice(0,3).map(function(t){
    t = t || {};
    return { dept:dept(t.dept), sel:str(t.sel), name:str(t.name), desig:str(t.desig), cdesig:str(t.cdesig) };
  });
  if(list.length) S.teachers = list;
  window.__BU.state = S;
  $('#titleInput').dispatchEvent(new Event('input', { bubbles:true })); /* saves */
  say('Shared details added. Now type your name and roll.');
}
var shareBtn = document.createElement('button');
shareBtn.type = 'button'; shareBtn.className = 'btn fb-open-share'; shareBtn.textContent = '\uD83D\uDD17 Share with your group';
shareBtn.style.cssText = 'width:100%;margin-top:14px';
opener.before(shareBtn);
var shareHint = document.createElement('p');
shareHint.className = 'tnote'; shareHint.style.marginTop = '6px';
shareHint.textContent = 'Sends course, teacher, title and design. Your name and roll are not included.';
opener.before(shareHint);
shareBtn.onclick = function(){
  var link = shareLink(), toast = $('#toast');
  function copied(){ toast.textContent = 'Link copied. Send it to your group.'; toast.classList.add('on'); setTimeout(function(){ toast.classList.remove('on'); }, 4000); }
  function copy(){
    if(navigator.clipboard) navigator.clipboard.writeText(link).then(copied, function(){ window.prompt('Copy this link', link); });
    else window.prompt('Copy this link', link);
  }
  if(navigator.share) navigator.share({ title:'Cover page details', url:link }).catch(function(e){ if(e.name !== 'AbortError') copy(); });
  else copy();
};
applyShared();
window.addEventListener('hashchange', applyShared);

/* ---------- teacher directory notes ---------- */
function note(text, cls){ var p = document.createElement('p'); p.className = 'tnote ' + (cls||''); p.textContent = text; return p; }
function decorate(){
  var S = window.__BU.state;
  all('#teachers .tcard').forEach(function(card){
    if($('.tnote', card)) return;
    var t = S.teachers[+card.getAttribute('data-i')]; if(!t) return;
    var list = (window.BU_TEACHERS || {})[t.dept || S.dept] || [];
    var hit = list.filter(function(x){ return x[0] === t.sel; })[0];
    if(hit && hit[2]) card.appendChild(note('This teacher is on study leave. Check before submitting to them.', 'leave'));
    if(t.sel === '__manual' && !t.dept && t.name) card.appendChild(note('The cover will show your department for this teacher. Change “Teacher’s department” if that is wrong.'));
    else if(t.sel && t.sel !== '__manual' && !hit) card.appendChild(note('This teacher is not in the selected department. Choose again.', 'leave'));
    var p = note('Teacher list last updated: ' + UPDATED + '. '), a = document.createElement('a');
    a.href = '#'; a.textContent = 'Report a wrong designation';
    a.onclick = function(e){
      e.preventDefault();
      var cur = window.__BU.state, now = cur.teachers[+card.getAttribute('data-i')] || t;
      var name = now.sel === '__manual' ? now.name : now.sel;
      openFeedback('Wrong designation', 'Teacher: ' + (name || '') + '\nDepartment: ' + (now.dept || cur.dept || '') +
        '\nShown: ' + (now.desig === '__custom' ? now.cdesig : now.desig) + '\nCorrect designation: ');
    };
    p.appendChild(a); card.appendChild(p);
  });
}
new MutationObserver(decorate).observe($('#teachers'), {childList:true});
decorate();

/* ---------- editable Word export ---------- */
function x(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function hex(c){
  var m = String(c).match(/[\d.]+/g);
  if(!m || (m.length > 3 && +m[3] === 0)) return null;
  return m.slice(0,3).map(function(v){ return ('0'+(+v).toString(16)).slice(-2); }).join('').toUpperCase();
}
function wordFont(f){
  if(/Cormorant|EB Garamond/.test(f)) return 'Garamond';
  if(/Source Serif/.test(f)) return 'Cambria';
  return 'Calibri';
}
function build(page){
  var O = page.getBoundingClientRect(), out = [], media = [], n = 0;
  function box(el){ var r = el.getBoundingClientRect(); return {x:r.left-O.left, y:r.top-O.top, w:r.width, h:r.height}; }
  function anchor(b, uri, inner){
    var w = Math.max(1, Math.round(b.w*EMU)), h = Math.max(1, Math.round(b.h*EMU)); n++;
    out.push('<w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="'+n+'" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/>'
      +'<wp:positionH relativeFrom="page"><wp:posOffset>'+Math.round(b.x*EMU)+'</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>'+Math.round(b.y*EMU)+'</wp:posOffset></wp:positionV>'
      +'<wp:extent cx="'+w+'" cy="'+h+'"/><wp:wrapNone/><wp:docPr id="'+n+'" name="Item '+n+'"/><a:graphic><a:graphicData uri="'+uri+'">'+inner(w,h)+'</a:graphicData></a:graphic></wp:anchor></w:drawing></w:r>');
  }
  function xfrm(w,h,rot){ return '<a:xfrm'+(rot?' rot="'+rot+'"':'')+'><a:off x="0" y="0"/><a:ext cx="'+w+'" cy="'+h+'"/></a:xfrm>'; }
  var RECT = '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>';
  function wsp(b, o){
    anchor(b, 'http://schemas.microsoft.com/office/word/2010/wordprocessingShape', function(w,h){
      var geom = o.path ? '<a:custGeom><a:avLst/><a:pathLst><a:path w="'+w+'" h="'+h+'">'+o.path(w,h)+'</a:path></a:pathLst></a:custGeom>'
        : o.round ? '<a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom>' : RECT;
      return '<wps:wsp><wps:cNvSpPr'+(o.text?' txBox="1"':'')+'/><wps:spPr>'+xfrm(w,h,o.rot)+geom
        +(o.fill?'<a:solidFill><a:srgbClr val="'+o.fill+'"/></a:solidFill>':'<a:noFill/>')
        +(o.line?'<a:ln w="'+Math.round(o.lw*EMU)+'"><a:solidFill><a:srgbClr val="'+o.line+'"/></a:solidFill></a:ln>':'<a:ln><a:noFill/></a:ln>')
        +'</wps:spPr>'+(o.text?'<wps:txbx><w:txbxContent>'+o.text+'</w:txbxContent></wps:txbx>':'')
        +'<wps:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0"><a:noAutofit/></wps:bodyPr></wps:wsp>';
    });
  }
  function pt(tag, pts){ return '<a:'+tag+'>'+pts.map(function(p){ return '<a:pt x="'+Math.round(p[0])+'" y="'+Math.round(p[1])+'"/>'; }).join('')+'</a:'+tag+'>'; }
  function picture(el){
    var c = document.createElement('canvas'); c.width = el.naturalWidth || 400; c.height = el.naturalHeight || 400;
    c.getContext('2d').drawImage(el, 0, 0, c.width, c.height);
    var bin = atob(c.toDataURL('image/png').split(',')[1]), u = new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) u[i] = bin.charCodeAt(i);
    media.push(u);
    var id = media.length, b = box(el), k = Math.min(b.w/c.width, b.h/c.height), op = +getComputedStyle(el).opacity;
    b = {x:b.x+(b.w-c.width*k)/2, y:b.y+(b.h-c.height*k)/2, w:c.width*k, h:c.height*k};
    anchor(b, 'http://schemas.openxmlformats.org/drawingml/2006/picture', function(w,h){
      return '<pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="i'+id+'.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId'+id+'">'+(op<1?'<a:alphaModFix amt="'+Math.round(op*100000)+'"/>':'')+'</a:blip><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr>'+xfrm(w,h)+RECT+'</pic:spPr></pic:pic>';
    });
  }
  function decor(el, cs){
    var b = box(el), fill = hex(cs.backgroundColor);
    var s = ['Top','Right','Bottom','Left'].map(function(k){
      var w = parseFloat(cs['border'+k+'Width']) || 0;
      return {w:w, c: cs['border'+k+'Style'] !== 'none' && w ? hex(cs['border'+k+'Color']) : null};
    });
    var same = s.every(function(e){ return e.c && e.c === s[0].c && e.w === s[0].w; });
    if(el.classList.contains('x-top')){
      wsp(b, {fill:fill, path:function(w,h){ var r = 41.6*EMU, k = .5523;
        return pt('moveTo',[[0,0]])+pt('lnTo',[[w,0]])+pt('lnTo',[[w,h-r]])+pt('cubicBezTo',[[w,h-r+r*k],[w/2+w/2*k,h],[w/2,h]])+pt('cubicBezTo',[[w/2-w/2*k,h],[0,h-r+r*k],[0,h-r]])+'<a:close/>'; }});
    } else if(same){
      var d = s[0].w;
      wsp({x:b.x+d/2, y:b.y+d/2, w:b.w-d, h:b.h-d}, {fill:fill, line:s[0].c, lw:d});
    } else {
      if(fill) wsp(b, {fill:fill, round: parseFloat(cs.borderTopLeftRadius) > 0});
      [[b.x,b.y,b.w,s[0].w],[b.x+b.w-s[1].w,b.y,s[1].w,b.h],[b.x,b.y+b.h-s[2].w,b.w,s[2].w],[b.x,b.y,s[3].w,b.h]].forEach(function(r,i){
        if(s[i].c) wsp({x:r[0],y:r[1],w:r[2],h:r[3]}, {fill:s[i].c});
      });
    }
    /* the two CSS pseudo-element accent bars */
    var em = parseFloat(cs.fontSize);
    if(el.classList.contains('s-rule')) wsp({x:b.x, y:b.y-.1*em, w:4*em, h:.27*em}, {fill:hex(getComputedStyle(el,'::before').backgroundColor)});
    if(el.classList.contains('x-type')) wsp({x:b.x, y:b.y+b.h/2-.1*em, w:3*em, h:.2*em}, {fill:hex(getComputedStyle(el,'::before').backgroundColor)});
  }
  function runs(el){
    var h = '', w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), node;
    while((node = w.nextNode())){
      var t = node.nodeValue.replace(/\s+/g,' '); if(!t) continue;
      var c = getComputedStyle(node.parentElement), f = wordFont(c.fontFamily), sz = Math.round(parseFloat(c.fontSize)*1.5);
      var ls = parseFloat(c.letterSpacing) || 0;
      h += run(t, f, sz, c, ls);
    }
    if(getComputedStyle(el,'::after').content === '":"'){ var k = getComputedStyle(el); h += run(':', wordFont(k.fontFamily), Math.round(parseFloat(k.fontSize)*1.5), k, 0); }
    return h;
  }
  function run(t, f, sz, c, ls){
    var bold = +c.fontWeight >= 600;
    return '<w:r><w:rPr><w:rFonts w:ascii="'+f+'" w:hAnsi="'+f+'" w:cs="Nirmala UI"/>'+(bold?'<w:b/><w:bCs/>':'')+(c.fontStyle==='italic'?'<w:i/><w:iCs/>':'')
      +(c.textTransform==='uppercase'?'<w:caps/>':'')+'<w:color w:val="'+(hex(c.color)||'000000')+'"/>'+(ls?'<w:spacing w:val="'+Math.round(ls*15)+'"/>':'')
      +'<w:sz w:val="'+sz+'"/><w:szCs w:val="'+sz+'"/></w:rPr><w:t xml:space="preserve">'+x(t)+'</w:t></w:r>';
  }
  function textbox(el, cs){
    var b = box(el), rot = 0;
    var lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize)*1.3;
    var al = cs.textAlign === 'center' ? 'center' : (cs.textAlign === 'right' || cs.textAlign === 'end') ? 'right' : 'left';
    if(el.parentElement.classList.contains('s-vert')){
      rot = 16200000; al = 'center';
      b = {x:b.x+b.w/2-el.offsetWidth/2, y:b.y+b.h/2-el.offsetHeight/2, w:el.offsetWidth, h:el.offsetHeight};
    } else {
      if(/flex/.test(cs.display)){ var rg = document.createRange(); rg.selectNodeContents(el); var r = rg.getBoundingClientRect(); b.w -= r.left-O.left-b.x; b.x = r.left-O.left; }
      else {
        var l = parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth), rt = parseFloat(cs.paddingRight)+parseFloat(cs.borderRightWidth), tp = parseFloat(cs.paddingTop)+parseFloat(cs.borderTopWidth);
        b.x += l; b.w -= l+rt; b.y += tp; b.h -= tp;
      }
      /* spare width, so a substitute font in Word does not wrap early */
      var extra = b.h < lh*1.6 ? b.w*.2+10 : 6;
      if(al === 'center') b.x -= extra/2; else if(al === 'right') b.x -= extra;
      b.w += extra; b.x = Math.max(0, b.x); b.w = Math.min(b.w, PW-b.x);
    }
    b.h += lh*.35;
    var line = /[\u0980-\u09FF]/.test(el.textContent) ? '' : ' w:line="'+Math.round(lh*15)+'" w:lineRule="exact"';
    wsp(b, {rot:rot, text:'<w:p><w:pPr><w:spacing w:before="0" w:after="0"'+line+'/><w:jc w:val="'+al+'"/></w:pPr>'+runs(el)+'</w:p>'});
  }
  function walk(el){
    var cs = getComputedStyle(el); if(cs.display === 'none') return;
    if(el.tagName === 'IMG'){ picture(el); return; }
    if(el.tagName.toLowerCase() === 'svg'){
      var f = hex($('polygon', el).getAttribute('fill').replace(/^#(..)(..)(..)$/, function(m,r,g,b){ return 'rgb('+[r,g,b].map(function(v){ return parseInt(v,16); })+')'; }));
      wsp(box(el), {fill:f, path:function(w,h){ return pt('moveTo',[[0,0]])+[[w,0],[w*.965,h/2],[w,h],[0,h],[w*.035,h/2]].map(function(p){ return pt('lnTo',[p]); }).join('')+'<a:close/>'; }});
      return;
    }
    decor(el, cs);
    var kids = Array.prototype.slice.call(el.children);
    var inline = kids.every(function(k){ return /^inline/.test(getComputedStyle(k).display); });
    if(inline && el.textContent.trim()){ textbox(el, cs); kids.forEach(function(k){ if(k.classList.contains('blank')) decor(k, getComputedStyle(k)); }); }
    else kids.forEach(walk);
  }
  Array.prototype.forEach.call(page.children, walk);
  return {xml:out.join(''), media:media};
}
var CRC = [];
for(var i=0;i<256;i++){ var c=i; for(var k=0;k<8;k++) c = c&1 ? 0xEDB88320^(c>>>1) : c>>>1; CRC[i]=c>>>0; }
function zip(files){
  var te = new TextEncoder(), parts = [], cen = [], off = 0, size = 0;
  function le(a){ var u = []; a.forEach(function(f){ for(var i=0;i<f[1];i++) u.push((f[0]>>>(8*i))&255); }); return new Uint8Array(u); }
  files.forEach(function(f){
    var name = te.encode(f[0]), data = typeof f[1] === 'string' ? te.encode(f[1]) : f[1], crc = 0xFFFFFFFF;
    for(var i=0;i<data.length;i++) crc = CRC[(crc^data[i])&255]^(crc>>>8);
    crc = (crc^0xFFFFFFFF)>>>0;
    var common = [[20,2],[0x800,2],[0,2],[0,2],[33,2],[crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2]];
    parts.push(le([[0x04034b50,4]].concat(common)), name, data);
    cen.push(le([[0x02014b50,4],[20,2]].concat(common,[[0,2],[0,2],[0,2],[0,4],[off,4]])), name);
    off += 30+name.length+data.length; size += 46+name.length;
  });
  var end = le([[0x06054b50,4],[0,4],[files.length,2],[files.length,2],[size,4],[off,4],[0,2]]);
  return new Blob(parts.concat(cen,[end]), {type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function docx(res){
  var H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', S = 'http://schemas.openxmlformats.org/';
  var doc = H+'<w:document xmlns:w="'+S+'wordprocessingml/2006/main" xmlns:r="'+S+'officeDocument/2006/relationships" xmlns:wp="'+S+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+S+'drawingml/2006/main" xmlns:pic="'+S+'drawingml/2006/picture" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><w:body><w:p>'+res.xml+'</w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="0" w:right="0" w:bottom="0" w:left="0" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>';
  var rel = function(list){ return H+'<Relationships xmlns="'+S+'package/2006/relationships">'+list+'</Relationships>'; };
  var R = function(id,type,t){ return '<Relationship Id="'+id+'" Type="'+S+'officeDocument/2006/relationships/'+type+'" Target="'+t+'"/>'; };
  return zip([
    ['[Content_Types].xml', H+'<Types xmlns="'+S+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
    ['_rels/.rels', rel(R('rId1','officeDocument','word/document.xml'))],
    ['word/document.xml', doc],
    ['word/_rels/document.xml.rels', rel(res.media.map(function(m,i){ return R('rId'+(i+1),'image','media/i'+(i+1)+'.png'); }).join(''))]
  ].concat(res.media.map(function(m,i){ return ['word/media/i'+(i+1)+'.png', m]; })));
}
function makeHost(){
  /* reuse the site's own page markup: render the preview, then clone it unscaled */
  window.__BU.renderPreview();
  var host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:0;top:0;width:210mm;height:297mm;z-index:-1;pointer-events:none';
  host.appendChild($('#pageScale .page').cloneNode(true));
  document.body.appendChild(host);
  var page = host.firstChild, fb = $('[data-fit]', page), f = 1;
  page.style.setProperty('--fit', 1);
  while(fb.scrollHeight > fb.clientHeight+1 && f > .5){ f -= .015; page.style.setProperty('--fit', f.toFixed(3)); }
  return host;
}
function fileName(){
  var d = window.__BU.compute(window.__BU.state);
  return ([d.typeLabel, d.courseCode, d.group ? (d.stu.group || 'Group') : d.stu.name, d.stu.roll].filter(Boolean).join('_').replace(/[\\\/:*?"<>|\s]+/g,'_') || 'Cover_Page') + '.docx';
}
var wordBusy = false;
function exportWord(){
  if(wordBusy) return;
  wordBusy = true;
  var toast = $('#toast'), host;
  function say(m){ toast.textContent = m; toast.classList.add('on'); setTimeout(function(){ toast.classList.remove('on'); }, 4000); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function(){
    host = makeHost();
    return Promise.all(all('img', host).map(function(im){ return im.decode ? im.decode().catch(function(){}) : null; }));
  }).then(function(){
    var url = URL.createObjectURL(docx(build(host.firstChild))), a = document.createElement('a');
    a.href = url; a.download = fileName(); document.body.appendChild(a); a.click();
    setTimeout(function(){ a.remove(); URL.revokeObjectURL(url); }, 4000);
    say('Editable Word file downloaded');
    if(window.buTrackExport) window.buTrackExport('docx');
  }).catch(function(e){ console.error(e); say('Could not make the Word file. Please try again.'); })
    .then(function(){ if(host) host.remove(); wordBusy = false; });
}
/* take over only the Word menu item; PDF and Print stay as they are */
window.addEventListener('click', function(e){
  if(!e.target.closest || !e.target.closest('.xitem[data-x="docx"]')) return;
  e.stopPropagation();
  $('#xmenu').hidden = true; $('#xback').hidden = true;
  all('#btnExport,#btnExport2').forEach(function(b){ b.setAttribute('aria-expanded','false'); });
  exportWord();
}, true);
})();
