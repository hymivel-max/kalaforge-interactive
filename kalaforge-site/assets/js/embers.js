(function(){
  const c=document.getElementById('ember-canvas'); if(!c) return;
  const ctx=c.getContext('2d'); let W,H,parts=[],mx=0,my=0;
  const mobile=matchMedia('(max-width:768px)').matches;
  const N=mobile?40:90;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;}
  function make(){return{x:Math.random()*W,y:Math.random()*H,r:0.6+Math.random()*2,s:0.2+Math.random()*0.6,a:0.3+Math.random()*0.6,c:Math.random()<0.3?'#FF6A00':'#FF2A14'};}
  size(); for(let i=0;i<N;i++)parts.push(make());
  addEventListener('resize',size);
  addEventListener('mousemove',e=>{mx=(e.clientX/W-0.5)*12;my=(e.clientY/H-0.5)*12;},{passive:true});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(); return; }
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(const p of parts){
      p.y-=p.s; p.x+=Math.sin(p.y*0.01)*0.2;
      if(p.y<-5){Object.assign(p,make(),{y:H+5});}
      ctx.globalAlpha=p.a; ctx.fillStyle=p.c;
      ctx.beginPath(); ctx.arc(p.x+mx*p.r*0.3,p.y+my*p.r*0.3,p.r,0,6.2832); ctx.fill();
    }
    ctx.globalAlpha=1;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(draw);
  }
  draw();
})();
