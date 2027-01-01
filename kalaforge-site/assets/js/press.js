(function(){
  const box=document.getElementById('swatches'); if(!box) return;
  const cols=[['Obsidian','#0B0D10'],['Void','#08090C'],['Silver','#E8EAEE'],['Crimson','#FF2A14'],['Molten','#FF6A00'],['Steel','#262A33']];
  cols.forEach(([n,hex])=>{
    const b=document.createElement('button'); b.className='card swatch'; b.type='button';
    b.style.background=hex; b.style.color=(hex==='#E8EAEE'?'#0B0D10':'#F4F5F7');
    const h=document.createElement('strong'); h.textContent=n; const c=document.createElement('code'); c.textContent=hex;
    b.append(h,document.createElement('br'),c);
    b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(hex); c.textContent='Copied';setTimeout(()=>c.textContent=hex,1200);});
    box.appendChild(b);
  });
})();
