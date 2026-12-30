(function(){var d=document.documentElement,b=document.getElementById('lg');
function set(l){d.lang=l;b.textContent=l==='id'?'English':'Bahasa Indonesia';try{localStorage.setItem('lg',l)}catch(e){}}
var l=/[?&]lang=id/.test(location.search)?'id':'';try{l=l||localStorage.getItem('lg')}catch(e){}
set(l==='id'?'id':'en');b.onclick=function(){set(d.lang==='id'?'en':'id')}})();
