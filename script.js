
const input=document.getElementById('matchSearch');
const cards=[...document.querySelectorAll('.match-card')];
input.addEventListener('input',()=>{const q=input.value.toLowerCase().trim();cards.forEach(c=>c.style.display=c.dataset.search.includes(q)?'flex':'none')});
