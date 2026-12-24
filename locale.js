(() => {
const button=document.getElementById('language');
const options=document.getElementById('language-options');
const choices=[...options.querySelectorAll('a')];
function updateLinks(){choices.forEach(link=>link.hash=location.hash)}
updateLinks(); addEventListener('hashchange',updateLinks);
  function close(returnFocus=false){
    options.hidden=true;
    button.setAttribute('aria-expanded','false');
    if(returnFocus)button.focus();
  }
  function open(){
    options.hidden=false;
    button.setAttribute('aria-expanded','true');
    choices[0].focus();
  }
  button.addEventListener('click',()=>options.hidden?open():close());
  button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();open();}});
  options.addEventListener('keydown',event=>{
    const current=choices.indexOf(document.activeElement);
    let next;
    if(event.key==='ArrowDown')next=(current+1)%choices.length;
    if(event.key==='ArrowUp')next=(current+choices.length-1)%choices.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=choices.length-1;
    if(next!==undefined){event.preventDefault();choices[next].focus();}
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!options.hidden){event.preventDefault();close(true);}});
  document.addEventListener('click',event=>{if(!event.target.closest('.language-picker'))close();});
  document.addEventListener('focusin',event=>{if(!event.target.closest('.language-picker'))close();});
})();
