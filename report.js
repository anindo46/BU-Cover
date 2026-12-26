/* Usage report: sends anonymous export counts (department, type, format). No names or rolls. */
(function(){
  'use strict';
  /* PASTE your Google Apps Script web app URL (ends with /exec) between the quotes */
  window.BU_REPORT_URL = '';
  /* While the line above is empty, counts are kept in the same Firebase database as stats.js */
  window.BU_REPORT_DB = 'https://anonymous-1ba39-default-rtdb.asia-southeast1.firebasedatabase.app/stats/report';

  var TYPES = ['assignment','lab','term','project','casestudy','field','presentation','report','other'];
  function send(kind){
    var url = window.BU_REPORT_URL, app = window.__BU;
    if(!app || !window.fetch) return;
    var s = app.state;
    var dept = s.dept || 'NONE', type = TYPES.indexOf(s.type) < 0 ? 'other' : s.type;
    if(!url){
      var day = new Date(Date.now() + 6 * 3600000).toISOString().slice(0,10); /* Dhaka date */
      var o = {}; o[dept + '~' + type + '~' + kind] = { '.sv': { increment: 1 } };
      try{ fetch(window.BU_REPORT_DB + '/' + day + '.json', { method:'PATCH', keepalive:true, body:JSON.stringify(o) }).catch(function(){}); }catch(e){}
      return;
    }
    var body = JSON.stringify({ dept: dept, type: type, kind: kind });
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
