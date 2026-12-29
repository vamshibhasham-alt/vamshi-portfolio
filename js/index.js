{
const $=i=>document.getElementById(i),prints=[...document.querySelectorAll('.print')];
$('prints').addEventListener('click',e=>{
  const b=e.target.closest('.print');if(!b)return;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const n=prints.filter(p=>p.getAttribute('aria-pressed')==='true').length;
  $('tip').textContent=n===prints.length?'All four developed. You’d do well in a darkroom.':n+' of '+prints.length+' developed. Tap a print to develop it.';
});
$('still').addEventListener('click',e=>{
  const on=$('brands').classList.toggle('still');e.currentTarget.setAttribute('aria-label',on?'Play scrolling logos':'Pause scrolling logos');
});
const D=[['Airport taxi',640],['Client lunch',1250],['Hotel, one night',4800]],f=n=>'₹'+n.toLocaleString('en-IN');
$('rc').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const on=D.filter((d,i)=>$('x'+i).getAttribute('aria-pressed')==='true');
  $('rl').innerHTML=on.map(d=>`<li>${d[0]}<span>${f(d[1])}</span></li>`).join('')||'<li class="mt">Nothing here yet.</li>';
  $('tt').textContent=f(on.reduce((a,d)=>a+d[1],0));
});
$('who').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  for(const x of $('who').children)x.setAttribute('aria-pressed',x===b);
  for(const li of $('rows').children){const on=li.dataset.s.includes(b.dataset.r);li.classList.toggle('no',!on);li.lastElementChild.textContent=on?'Visible':'Hidden'}
});
}
