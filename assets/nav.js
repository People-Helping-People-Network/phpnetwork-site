/* Shared menu behavior for story pages and Our Method: folders and the phone menu button. */
(function(){
  var hdr=document.querySelector('.hdr'); if(!hdr) return;
  var dds=[].slice.call(hdr.querySelectorAll('.dd'));
  function closeAll(){dds.forEach(function(d){d.classList.remove('open');d.querySelector('.ddb').setAttribute('aria-expanded','false')})}
  dds.forEach(function(d){var b=d.querySelector('.ddb');b.addEventListener('click',function(){var o=!d.classList.contains('open');closeAll();d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
  document.addEventListener('click',function(e){if(!e.target.closest('.dd'))closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();hdr.classList.remove('open')}});
  var mb=hdr.querySelector('.menu-btn');
  if(mb) mb.addEventListener('click',function(){var o=hdr.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
  [].forEach.call(hdr.querySelectorAll('.nav a'),function(a){a.addEventListener('click',function(){hdr.classList.remove('open');closeAll()})});
})();

document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});
