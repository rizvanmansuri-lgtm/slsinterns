(function(){
  var cards=document.querySelectorAll('.pc2'),m=document.getElementById('pc2modal');
  if(!m)return;
  function close(){m.hidden=true;document.body.style.overflow=''}
  cards.forEach(function(c){
    var t=c.querySelector('.pc2__text'),b=c.querySelector('.pc2__more');
    if(t.scrollHeight>t.clientHeight+4)b.hidden=false;
    b.addEventListener('click',function(){
      m.querySelector('.pc2modal__logo').innerHTML=c.querySelector('.pc2__logo').innerHTML;
      m.querySelector('.pc2modal__cat').textContent=c.querySelector('.pc2__cat').textContent;
      m.querySelector('h2').textContent=c.querySelector('h2').textContent;
      m.querySelector('.pc2modal__text').innerHTML=t.innerHTML;
      m.hidden=false;document.body.style.overflow='hidden';
    });
  });
  m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('pc2modal__x'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
