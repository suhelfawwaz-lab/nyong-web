// DAFTAR KARYA: j = judul, k = kategori, src = alamat foto
const karya=[
  {j:'Poster McLaren – Feel the Speed',k:'Desain Poster',src:'img/mclaren.png'},
  {j:'MoneyHeng – Aplikasi Dompet Digital',k:'UI Aplikasi',src:'img/moneyheng.png'},
  {j:'Elfaz.com – Dashboard Proyek',k:'Dashboard Web',src:'img/elfaz.png'}
];
let cat='Semua';
const $=s=>document.querySelector(s);
function render(){
  const cats=['Semua',...new Set(karya.map(k=>k.k))];
  $('#filters').innerHTML=cats.map(c=>`<button class="${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('');
  $('#grid').innerHTML=karya.map((k,i)=>({k,i})).filter(x=>cat==='Semua'||x.k.k===cat).map(({k,i})=>`<div class="item" data-i="${i}"><div class="ph"><img src="${k.src}" alt="${k.j}" loading="lazy"><span class="tag">${k.k}</span></div></div>`).join('');
}
$('#filters').onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;render()}};
$('#grid').onclick=e=>{const it=e.target.closest('.item');if(!it)return;const k=karya[it.dataset.i];$('#lb img').src=k.src;$('#lb span').textContent=k.j+' · '+k.k;$('#lb').classList.add('on')};
$('#lb').onclick=()=>$('#lb').classList.remove('on');
$('#up').onchange=e=>{[...e.target.files].forEach(f=>karya.unshift({j:f.name.replace(/\.[^.]+$/,''),k:'Karya Saya',src:URL.createObjectURL(f)}));render()};
// Hero sebelum/sesudah
$('#heroPh').insertAdjacentHTML('afterbegin',`<img src="${karya[0].src}" alt="Sesudah"><img class="split" src="${karya[0].src}" alt="Sebelum" style="position:absolute;inset:0">`);
// Kontak
$('#f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href=`mailto:halo@lensaedit.id?subject=${encodeURIComponent('Pesan dari '+d.get('n'))}&body=${encodeURIComponent(d.get('m')+'\n\n'+d.get('n')+' ('+d.get('e')+')')}`};
$('#wa').onclick=()=>{const d=new FormData($('#f'));window.open(`https://wa.me/628120000000?text=${encodeURIComponent('Halo, saya '+(d.get('n')||'')+'. '+(d.get('m')||''))}`,'_blank')};
// Navigasi hash
function route(){const p=['beranda','galeri','kontak'].includes(location.hash.slice(1))?location.hash.slice(1):'beranda';
  document.querySelectorAll('.page').forEach(s=>s.classList.toggle('on',s.id===p));
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.p===p));scrollTo(0,0)}
addEventListener('hashchange',route);render();route();
