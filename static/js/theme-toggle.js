(function(){var r=document.documentElement,b=document.querySelector('.theme-toggle');
function paint(){b.textContent=r.dataset.theme==='dark'?'\u2600':'\u263E'}
b.addEventListener('click',function(){r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';
try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}paint()});paint()})();
