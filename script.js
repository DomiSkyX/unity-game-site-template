const k='reviews';
const out=document.getElementById('reviews');
function render(){const d=JSON.parse(localStorage.getItem(k)||'[]');out.innerHTML=d.map(x=>`<div class='review'><b>${x.n}</b><p>${x.r}</p></div>`).join('')}
render();
document.getElementById('f').onsubmit=e=>{e.preventDefault();const arr=JSON.parse(localStorage.getItem(k)||'[]');arr.unshift({n:n.value||'Anonymous',r:r.value});localStorage.setItem(k,JSON.stringify(arr));f.reset();render();}
