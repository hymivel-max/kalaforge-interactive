(function(){
  const C = window.STUDIO_CONFIG || {};
  document.querySelectorAll('[data-cfg]').forEach(el=>{
    const k=el.dataset.cfg;
    if(k==='copyright') el.innerHTML = `&copy; ${C.year} ${C.copyrightOwner}. All Rights Reserved.`;
    else if(k==='email') el.textContent = C.email || 'Coming Soon — Update in config.js';
    else if(C[k]) el.textContent = C[k];
  });
  const links=[['GitHub',C.githubUrl],['YouTube',C.youtubeUrl],['Instagram',C.instagramUrl],['Discord',C.discordUrl],['Steam',C.steamUrl]].filter(x=>x[1]);
  document.querySelectorAll('[data-links]').forEach(box=>{
    box.innerHTML = links.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`).join('');
  });
  const ch=document.getElementById('channels');
  if(ch){
    const cards=[['Email',C.email,C.email?`mailto:${C.email}`:''],['GitHub',C.githubUrl],['YouTube',C.youtubeUrl],['Instagram',C.instagramUrl],['Discord',C.discordUrl],['Steam',C.steamUrl]];
    ch.innerHTML = cards.map(([n,u,m])=>{
      const target = u? (m||u):'';
      return target? `<a class="card" href="${target}" target="_blank" rel="noopener"><h3>${n}</h3><p>Open</p></a>`
                   : `<div class="card"><h3>${n}</h3><p class="mono">Configuring Soon</p></div>`;
    }).join('');
  }
  const form=document.getElementById('cform');
  if(form){
    const email=C.email;
    const buildMsg=f=>`From: ${f.name.value}\nSubject: ${f.subject.value}\n\n${f.message.value}`;
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const f=form, err=document.getElementById('cerr'), note=document.getElementById('cnote');
      if(!f.name.value.trim()||!f.message.value.trim()){err.textContent='Name and message are required.';return;}
      err.textContent='';
      if(email){ location.href=`mailto:${email}?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(buildMsg(f))}`; }
      else note.textContent='Email not configured yet. Use Copy Summary.';
    });
    document.getElementById('copy').addEventListener('click',()=>{
      const msg=buildMsg(form);
      navigator.clipboard && navigator.clipboard.writeText(msg);
      document.getElementById('cnote').textContent='Message copied to clipboard.';
    });
  }
  const filters=document.querySelectorAll('.filters button');
  filters.forEach(b=>b.addEventListener('click',()=>{
    filters.forEach(x=>x.classList.toggle('on',x===b));
    document.querySelectorAll('#cards [data-cat]').forEach(c=>{
      c.style.display = (b.dataset.f==='all'||c.dataset.cat===b.dataset.f)?'':'none';
    });
  }));
  const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target);}}),{threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
  document.querySelectorAll('.tilt').forEach(c=>{
    if(matchMedia('(hover:none)').matches) return;
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform=`perspective(800px) rotateX(${(0.5-y)*6}deg) rotateY(${(x-0.5)*6}deg)`;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');});
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
  const bar=document.getElementById('progress');
  addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;},{passive:true});
  const burger=document.querySelector('.burger'), drawer=document.querySelector('.drawer');
  if(burger&&drawer) burger.addEventListener('click',()=>drawer.classList.toggle('open'));
  document.querySelectorAll('a[data-link]').forEach(a=>{ if(a.getAttribute('href')===location.pathname.split('/').pop()||(a.getAttribute('href')==='./index.html'&&location.pathname.endsWith('/'))) a.classList.add('active'); });
})();
