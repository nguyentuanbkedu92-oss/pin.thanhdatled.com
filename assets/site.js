(function(){
  document.querySelectorAll('[data-card-grid]').forEach(function(grid){
    var cards=[].slice.call(grid.children),limit=parseInt(grid.getAttribute('data-card-grid')||'24',10),shown=limit;
    var button=document.querySelector('[data-load-more="'+grid.id+'"]');
    function render(){cards.forEach(function(c,i){c.style.display=i<shown?'':'none'});if(button)button.style.display=shown<cards.length?'block':'none';}
    if(button)button.addEventListener('click',function(){shown+=limit;render();});
    var searchId=grid.getAttribute('data-search');var search=searchId&&document.getElementById(searchId);
    function apply(q){q=(q||'').toLowerCase().trim();if(!q){render();return;}
      cards.forEach(function(c){c.style.display=c.textContent.toLowerCase().includes(q)?'':'none';});
      if(button)button.style.display='none';}
    if(search)search.addEventListener('input',function(){apply(search.value);});
    var q=new URLSearchParams(location.search).get('q');
    if(q&&search){search.value=q;apply(q);}else{render();}
  });
})();