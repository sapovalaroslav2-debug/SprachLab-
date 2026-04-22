function toggleMenu(){
let s=document.getElementById('sidebar');
s.style.left = s.style.left==='0px' ? '-260px':'0px';
}

function showSection(id){
document.querySelectorAll('.content').forEach(el=>el.classList.remove('active'));
document.getElementById(id).classList.add('active');
}
