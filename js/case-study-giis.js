{
const rows=[['Support is in progress',1,1,1,1],['How to help in class',1,1,0,0],['Progress over time',1,0,1,1],['Session notes',1,0,0,1],['Overview of all cases',0,0,0,1]];
document.getElementById('see').innerHTML=rows.map(([t,...c])=>`<tr><th scope="row">${t}</th>${c.map(x=>`<td><i class="${x?'y':'n'}"></i><span class="sr">${x?'Visible':'Hidden'}</span></td>`).join('')}</tr>`).join('');
}
