// Reveal archive targets reached through existing shared links.
function revealArchiveTarget(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 if(!id)return;
 const target=document.getElementById(id);if(!target)return;
 let node=target;
 while(node){if(node.tagName==='DETAILS')node.open=true;node=node.parentElement;}
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
addEventListener('hashchange',revealArchiveTarget);
addEventListener('DOMContentLoaded',revealArchiveTarget);
