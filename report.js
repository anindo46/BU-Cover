/* Usage report: sends anonymous export counts (department, type, format). No names or rolls. */
(function(){
  'use strict';
  /* PASTE your Google Apps Script web app URL (ends with /exec) between the quotes */
  window.BU_REPORT_URL = '';

  var TYPES = ['assignment','lab','term','project','casestudy','field','presentation','report','other'];
  function send(kind){
    var url = window.BU_REPORT_URL, app = window.__BU;
    if(!url || !app) return;
    var s = app.state;
    var body = JSON.stringify({ dept: s.dept || 'NONE', type: TYPES.indexOf(s.type) < 0 ? 'other' : s.type, kind: kind });
    try{ fetch(url, { method:'POST', mode:'no-cors', keepalive:true, headers:{'Content-Type':'text/plain'}, body:body }).catch(function(){}); }catch(e){}
  }
  var prev = window.buTrackExport;
  window.buTrackExport = function(kind){
    try{ if(prev) prev.apply(this, arguments); }catch(e){}
    send(kind);
  };
  document.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('.xitem[data-x="print"]')) send('print');
  }, true);
})();
