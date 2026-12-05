(function(){
  var s=document.getElementById('ridge'),out='';
  function rng(a){return function(){a=(a*16807)%2147483647;return(a-1)/2147483646}}
  [{c:'#10303a',y:230,h:70,n:34,seed:3},{c:'#0d2630',y:290,h:90,n:42,seed:7},{c:'#081a21',y:350,h:120,n:52,seed:11}].forEach(function(L){
    var r=rng(L.seed),d='M0 400 L0 '+L.y;
    for(var i=0;i<=L.n;i++){
      var x=i*1440/L.n,b=L.y+Math.sin(i*.45+L.seed)*18,t=b-L.h*(.45+r()*.55);
      d+=' L'+(x-14).toFixed(0)+' '+b.toFixed(0)+' L'+x.toFixed(0)+' '+t.toFixed(0)+' L'+(x+14).toFixed(0)+' '+b.toFixed(0);
    }
    d+=' L1440 400 Z';out+='<path d="'+d+'" fill="'+L.c+'"/>';
  });
  s.innerHTML=out;
  var hero=document.querySelector('header.hero'),main=document.querySelector('main'),pv=document.getElementById('pv');
  function route(){
    var p=location.hash==='#projects';
    hero.hidden=main.hidden=p;pv.hidden=!p;
    var t=!p&&location.hash.length>1?document.querySelector(location.hash):null;
    if(t)t.scrollIntoView();else window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  if(location.hash==='#projects')route();
  var target=new Date(2027,4,5,0,0,0).getTime();
  function pad(n,l){n=String(n);while(n.length<l)n='0'+n;return n}
  function tick(){
    var d=Math.max(0,target-Date.now()),s=Math.floor(d/1000);
    document.getElementById('cd').textContent=pad(Math.floor(s/86400),3);
    document.getElementById('ch').textContent=pad(Math.floor(s%86400/3600),2);
    document.getElementById('cm').textContent=pad(Math.floor(s%3600/60),2);
    document.getElementById('cs').textContent=pad(s%60,2);
    if(d===0)document.getElementById('done').textContent='Something new is arriving. Check back soon.';
  }
  tick();setInterval(tick,1000);
  var f=document.getElementById('f'),em=document.getElementById('em'),m=document.getElementById('msg');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value)){m.textContent='Enter a valid email address, like name@example.com.';return}
    m.textContent='Thanks, you’re on the list. We’ll write when there’s something worth sharing.';f.reset();
  });
})();
