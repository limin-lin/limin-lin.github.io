(() => {
  const root=document.documentElement;
  const button=document.getElementById('language');
  const options=document.getElementById('language-options');
  const choices=[...options.querySelectorAll('[data-language-choice]')];
  const languages={
    en:{tag:'en',label:'EN',title:'titleEn',aria:'Choose language'},
    zh:{tag:'zh-Hant',label:'繁體',title:'titleZh',aria:'選擇語言'},
    'zh-Hans':{tag:'zh-Hans',label:'简体',title:'titleHans',aria:'选择语言'}
  };
  const storageKey='site-language-session-v3';
  function setLanguage(lang,remember=false){
    const language=languages[lang];
    root.dataset.language=lang;
    root.lang=language.tag;
    button.querySelector('[data-language-label]').textContent=language.label;
    button.setAttribute('aria-label',language.aria);
    document.title=document.body.dataset[language.title];
    choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice.dataset.languageChoice===lang)));
    if(remember)try{sessionStorage.setItem(storageKey,lang);}catch{}
  }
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
  // Each new visit starts in English; keep a selection across this visit's pages.
  let language='en';
  try{const saved=sessionStorage.getItem(storageKey);if(Object.hasOwn(languages,saved))language=saved;}catch{}
  setLanguage(language);
  button.addEventListener('click',()=>options.hidden?open():close());
  button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();open();}});
  choices.forEach(choice=>choice.addEventListener('click',()=>{setLanguage(choice.dataset.languageChoice,true);close(true);}));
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
