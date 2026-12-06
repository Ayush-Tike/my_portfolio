(function(){
 var b=document.getElementById('menu'),n=document.getElementById('nav');
 function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);}
 b.addEventListener('click',function(){set(!n.classList.contains('open'));});
 n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();