{
const $=i=>document.getElementById(i),D=[['Airport taxi',640],['Client lunch',1250],['Hotel, one night',4800]],f=n=>'₹'+n.toLocaleString('en-IN');
$('rc').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const on=D.filter((d,i)=>$('x'+i).getAttribute('aria-pressed')==='true');
  $('rl').innerHTML=on.map(d=>`<li>${d[0]}<span>${f(d[1])}</span></li>`).join('')||'<li class="mt">Nothing here yet. Tap a receipt.</li>';
  $('tt').textContent=f(on.reduce((a,d)=>a+d[1],0));
});
}
