{
const $=i=>document.getElementById(i),big=$('big');
document.querySelector('main').addEventListener('click',e=>{
  const f=e.target.closest('figure');if(!f)return;const i=f.querySelector('img');
  $('bigimg').src=i.src;$('bigimg').alt=i.alt;$('bigcap').textContent=f.querySelector('figcaption').textContent;big.showModal();
});
$('shut').addEventListener('click',()=>big.close());
big.addEventListener('click',e=>{if(e.target===big)big.close()});
}
