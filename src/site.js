const nav=document.getElementById('navigation'),mobile=document.getElementById('mobileMenu');
function closeMenus({restore=false}={}){document.querySelectorAll('.nav-trigger').forEach(button=>{if(restore&&button.getAttribute('aria-expanded')==='true')button.focus();button.setAttribute('aria-expanded','false');document.getElementById(button.getAttribute('aria-controls')).hidden=true;});}
document.querySelectorAll('.nav-trigger').forEach(button=>{
 const panel=document.getElementById(button.getAttribute('aria-controls'));
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';closeMenus();button.setAttribute('aria-expanded',String(open));panel.hidden=!open;});
 button.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();closeMenus();button.setAttribute('aria-expanded','true');panel.hidden=false;panel.querySelector('a')?.focus();}});
});
mobile.addEventListener('click',()=>{const open=mobile.getAttribute('aria-expanded')!=='true';mobile.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);if(!open)closeMenus();});
document.addEventListener('click',event=>{if(!event.target.closest('.nav-item'))closeMenus();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeMenus({restore:true});if(nav.classList.contains('open')){nav.classList.remove('open');mobile.setAttribute('aria-expanded','false');mobile.focus();}}});
const services={data:{title:'Data & AI',description:'Connect information, insight and intelligent workflows to the needs of your business. Explore the scope and possibilities with Datum Consulting.'},cloud:{title:'Cloud solutions',description:'Build a foundation for your next chapter. Understand your systems, dependencies and operational needs before choosing a direction.'},software:{title:'Software engineering',description:'Turn business needs into a clear software direction, with the right context, user journeys and delivery expectations.'}};
function selectService(id){
 if(id!=='banking'&&!services[id])return;
 document.querySelectorAll('#serviceTabs [role=tab]').forEach(tab=>{const selected=tab.dataset.service===id;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});
 const banking=id==='banking';document.getElementById('experience').hidden=!banking;
 const info=document.getElementById('serviceInfo');info.hidden=banking;
 if(!banking){document.getElementById('serviceTitle').textContent=services[id].title;document.getElementById('serviceDescription').textContent=services[id].description;info.setAttribute('aria-labelledby',`tab-${id}`);}
}
document.addEventListener('click',event=>{const target=event.target.closest('[data-service]');if(!target)return;if(target.tagName==='A')event.preventDefault();selectService(target.dataset.service);closeMenus();nav.classList.remove('open');mobile.setAttribute('aria-expanded','false');if(!target.closest('#serviceTabs'))document.getElementById('serviceTabs').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
const tabs=[...document.querySelectorAll('#serviceTabs [role=tab]')];
document.getElementById('serviceTabs').addEventListener('keydown',event=>{const index=tabs.indexOf(document.activeElement);if(index<0)return;let next=index;if(event.key==='ArrowRight')next=(index+1)%tabs.length;else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else return;event.preventDefault();selectService(tabs[next].dataset.service);tabs[next].focus();});
document.getElementById('serviceDiscuss').addEventListener('click',()=>{selectService('banking');document.getElementById('message').focus();});
let language='en';document.getElementById('languageToggle').addEventListener('click',event=>{language=language==='en'?'vi':'en';event.currentTarget.firstChild.textContent=language.toUpperCase();event.currentTarget.setAttribute('aria-label',`Chat language ${language==='en'?'English':'Vietnamese'}. Switch language`);document.dispatchEvent(new CustomEvent('datum:language',{detail:{language}}));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{closeMenus();nav.classList.remove('open');mobile.setAttribute('aria-expanded','false');}));

document.getElementById('focusAssistant').addEventListener('click',()=>selectService('banking'));
