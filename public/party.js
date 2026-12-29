// Celebrations: 10 nursery / baby / reveal / classy ones plus two basketball favorites. Pure canvas, ~4 s.
// Built to stay smooth on phones: every picture is drawn once into a small cached image and then just stamped,
// the canvas never goes above 2x resolution, and the opening celebration waits until the app has finished loading.
(function(){
  const C=["#1E4D2B","#2E7A44","#5AA36F","#C8C372","#E0B34A","#FFFFFF"], GOLDS=["#E0B34A","#C8C372","#F3D98B","#B8973A"];
  const cv=document.createElement("canvas"); cv.id="party"; cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50"; document.body.appendChild(cv);
  const ctx=cv.getContext("2d"); let DPR=1; const fit=()=>{ DPR=Math.min(2,window.devicePixelRatio||1); cv.width=innerWidth*DPR; cv.height=innerHeight*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }; fit(); addEventListener("resize",fit);
  const rnd=(a,b)=>a+Math.random()*(b-a); const pick=a=>a[Math.floor(Math.random()*a.length)];
  const F={n:0};
  function easeOutBack(x){ const c1=1.70158,c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); }   // per-frame scratch, so shared pieces (hoop, clothesline, light sweep) draw once a frame
  function drawHoop(hx,hy){ ctx.save(); ctx.globalAlpha=1;
    ctx.fillStyle="#F5F7F4"; ctx.strokeStyle="#1E4D2B"; ctx.lineWidth=3; ctx.fillRect(hx-4,hy-48,64,48); ctx.strokeRect(hx-4,hy-48,64,48);
    ctx.strokeStyle="#C8C372"; ctx.lineWidth=5; ctx.beginPath(); ctx.ellipse(hx+18,hy,20,6,0,0,6.3); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,.85)"; ctx.lineWidth=1.4; for(let n=0;n<7;n++){ const a=n/6*3.14; ctx.beginPath(); ctx.moveTo(hx+18+Math.cos(a)*18,hy+2); ctx.lineTo(hx+18,hy+24); ctx.stroke(); }
    ctx.restore(); }
  function drawBall(x,y,rot){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
    ctx.fillStyle="#E0692A"; ctx.beginPath(); ctx.arc(0,0,14,0,6.3); ctx.fill();
    ctx.strokeStyle="#1E4D2B"; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(-14,0); ctx.lineTo(14,0); ctx.moveTo(0,-14); ctx.lineTo(0,14); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,14,0.3,2.2); ctx.arc(0,0,14,3.4,5.3); ctx.stroke(); ctx.restore(); }

  /* ---------- cached sprites ---------- */
  const cache={}; const sprite=(key,w,h,draw)=>{ if(cache[key]) return cache[key]; const c=document.createElement("canvas"); c.width=w*2; c.height=h*2; const g=c.getContext("2d"); g.scale(2,2); draw(g,w,h); return cache[key]=c; };
  const S={
    star:(col)=>sprite("st"+col,16,16,(g)=>{ const rg=g.createRadialGradient(8,8,0,8,8,8); rg.addColorStop(0,"#fff"); rg.addColorStop(0.35,col); rg.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=rg; g.fillRect(0,0,16,16);
      g.fillStyle=col; g.translate(8,8); g.beginPath(); for(let i=0;i<4;i++){ g.lineTo(0,-7); g.lineTo(1.6,-1.6); g.rotate(Math.PI/2); } g.closePath(); g.fill(); }),
    glow:(col)=>sprite("gl"+col,20,40,(g)=>{ const rg=g.createLinearGradient(0,0,0,40); rg.addColorStop(0,col); rg.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=rg; g.beginPath(); g.ellipse(10,20,6,20,0,0,6.3); g.fill(); }),
    ball:()=>sprite("ball",28,28,(g)=>{ g.fillStyle="#E0692A"; g.beginPath(); g.arc(14,14,13,0,6.3); g.fill(); g.strokeStyle="#1E4D2B"; g.lineWidth=1.6; g.beginPath(); g.moveTo(1,14); g.lineTo(27,14); g.moveTo(14,1); g.lineTo(14,27); g.stroke(); g.beginPath(); g.arc(14,14,13,0.3,2.2); g.stroke(); g.beginPath(); g.arc(14,14,13,3.4,5.3); g.stroke(); }),
    elephant:()=>sprite("ele",86,70,(g)=>{ g.fillStyle="#9FB2C4"; g.strokeStyle="#6E8396"; g.lineWidth=1.5;
      g.beginPath(); g.ellipse(38,40,30,20,0,0,6.3); g.fill(); g.stroke();                       // body
      [[18,52],[30,54],[46,54],[58,52]].forEach(([x,y])=>{ g.fillRect(x-4,y,9,14); g.strokeRect(x-4,y,9,14); });   // legs
      g.beginPath(); g.arc(64,28,15,0,6.3); g.fill(); g.stroke();                                // head
      g.fillStyle="#E9B8C8"; g.beginPath(); g.ellipse(56,26,9,12,-0.3,0,6.3); g.fill();           // ear
      g.strokeStyle="#9FB2C4"; g.lineWidth=7; g.lineCap="round"; g.beginPath(); g.moveTo(76,32); g.quadraticCurveTo(86,40,80,18); g.stroke();   // trunk up
      g.fillStyle="#1E2A1F"; g.beginPath(); g.arc(68,24,2,0,6.3); g.fill();
      g.fillStyle="#C8C372"; g.beginPath(); g.moveTo(30,20); g.lineTo(46,20); g.lineTo(38,8); g.fill(); }),   // gold saddle blanket
    cloud:()=>sprite("cloud",120,56,(g)=>{ g.fillStyle="rgba(255,255,255,0.95)"; [[30,34,22],[55,24,26],[82,32,22],[100,38,16]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,6.3); g.fill(); }); g.fillRect(26,34,80,20); }),
    hab:(i)=>sprite("hab"+i,64,100,(g)=>{ const cols=[["#2E7A44","#F5F1DE"],["#C8C372","#1E4D2B"],["#9FB2C4","#F5F1DE"]][i];
      g.save(); g.beginPath(); g.moveTo(32,2); g.bezierCurveTo(66,2,66,48,40,66); g.lineTo(24,66); g.bezierCurveTo(-2,48,-2,2,32,2); g.closePath(); g.clip();
      for(let k=0;k<6;k++){ g.fillStyle=cols[k%2]; g.fillRect(k*11,0,11,70); } g.restore();
      g.strokeStyle="rgba(0,0,0,.25)"; g.lineWidth=1; g.beginPath(); g.moveTo(32,2); g.bezierCurveTo(66,2,66,48,40,66); g.lineTo(24,66); g.bezierCurveTo(-2,48,-2,2,32,2); g.stroke();
      g.strokeStyle="#6B4E2E"; g.beginPath(); g.moveTo(25,66); g.lineTo(26,82); g.moveTo(39,66); g.lineTo(38,82); g.stroke(); g.fillStyle="#8A6A3E"; g.fillRect(23,82,18,13); }),
    foot:()=>sprite("foot",24,36,(g)=>{ g.fillStyle="#E59BBE"; g.globalAlpha=0.85; g.beginPath(); g.ellipse(12,22,8,12,0,0,6.3); g.fill(); g.fillStyle="#7FB0DA";
      [[5,8,2.6],[9,5,2.9],[13.5,4.5,3],[18,6.5,2.7],[21,10,2.3]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,6.3); g.fill(); }); }),
    stork:(f)=>sprite("stork"+f,120,90,(g)=>{ g.lineCap="round";
      g.strokeStyle="#F2C14E"; g.lineWidth=3; g.beginPath(); g.moveTo(84,22); g.lineTo(110,30); g.stroke();                  // beak
      g.fillStyle="#FFFFFF"; g.strokeStyle="#B9C2CC"; g.lineWidth=1.2; g.beginPath(); g.arc(80,22,8,0,6.3); g.fill(); g.stroke();   // head
      g.strokeStyle="#FFFFFF"; g.lineWidth=5; g.beginPath(); g.moveTo(76,26); g.quadraticCurveTo(66,38,58,40); g.stroke();      // neck
      g.fillStyle="#FFFFFF"; g.beginPath(); g.ellipse(48,42,22,11,-0.1,0,6.3); g.fill(); g.stroke();                           // body
      g.fillStyle="#EEF1F4"; g.beginPath(); if(f===0){ g.moveTo(40,38); g.lineTo(20,6); g.lineTo(60,34); } else { g.moveTo(40,44); g.lineTo(14,62); g.lineTo(60,46); } g.fill(); g.stroke();   // wing
      g.fillStyle="#1E2A1F"; g.beginPath(); g.moveTo(18,6); g.lineTo(26,10); g.lineTo(22,14); g.fill();
      g.strokeStyle="#F2C14E"; g.lineWidth=2; g.beginPath(); g.moveTo(32,46); g.lineTo(14,52); g.stroke();                     // legs trailing
      g.fillStyle="#1E2A1F"; g.beginPath(); g.arc(83,20,1.5,0,6.3); g.fill();
      g.strokeStyle="#C8C372"; g.lineWidth=1.5; g.beginPath(); g.moveTo(104,30); g.lineTo(100,52); g.moveTo(108,30); g.lineTo(112,52); g.stroke();   // bundle strings
      g.fillStyle="#F5F1DE"; g.beginPath(); g.moveTo(96,52); g.quadraticCurveTo(106,90,116,52); g.closePath(); g.fill(); g.strokeStyle="#C8C372"; g.stroke();
      g.fillStyle="#F0C89A"; g.beginPath(); g.arc(106,58,4.5,0,6.3); g.fill(); }),
    onesie:(i)=>sprite("on"+i,48,52,(g)=>{ const col=["#7FB0DA","#E59BBE","#F3D98B","#A7D3B5"][i];
      g.fillStyle="#8E8A45"; g.fillRect(14,0,4,8); g.fillRect(30,0,4,8);
      g.fillStyle=col; g.beginPath(); g.moveTo(14,6); g.lineTo(2,16); g.lineTo(8,24); g.lineTo(14,20); g.lineTo(14,40); g.quadraticCurveTo(24,52,34,40); g.lineTo(34,20); g.lineTo(40,24); g.lineTo(46,16); g.lineTo(34,6); g.quadraticCurveTo(24,14,14,6); g.fill();
      g.fillStyle="rgba(255,255,255,.7)"; g.font="700 11px sans-serif"; g.textAlign="center"; g.fillText(["♥","★","☺","✿"][i],24,32); }),
    puff:(col)=>sprite("pf"+col,64,64,(g)=>{ const rg=g.createRadialGradient(32,32,0,32,32,32); rg.addColorStop(0,col); rg.addColorStop(0.6,col+"99"); rg.addColorStop(1,col+"00"); g.fillStyle=rg; g.fillRect(0,0,64,64); }),
    sweep:()=>sprite("sw",320,40,(g)=>{ const lg=g.createLinearGradient(0,0,320,0); lg.addColorStop(0,"rgba(255,240,190,0)"); lg.addColorStop(0.5,"rgba(255,240,190,1)"); lg.addColorStop(1,"rgba(255,240,190,0)"); g.fillStyle=lg; g.fillRect(0,0,320,40); }),
  };
  let _ph=null; function photo(){ if(_ph) return _ph; _ph=new Image(); _ph.src="/badge.png"; _ph.onerror=()=>{ _ph.src="/ram.svg"; }; return _ph; }
  photo();   // start loading right away so her photo is ready for the first celebration
  const faceReady=()=>{ const im=photo(); return im.complete&&im.naturalWidth>0; };
  S.face=()=>sprite("face",128,128,(g)=>{ g.drawImage(photo(),0,0,128,128); });
  S.crown=()=>sprite("crown",90,60,(g)=>{ const gr=g.createLinearGradient(0,0,0,60); gr.addColorStop(0,"#F7E08A"); gr.addColorStop(1,"#B8973A"); g.fillStyle=gr; g.strokeStyle="#8A6A1E"; g.lineWidth=2;
    g.beginPath(); g.moveTo(6,54); g.lineTo(2,14); g.lineTo(24,34); g.lineTo(45,4); g.lineTo(66,34); g.lineTo(88,14); g.lineTo(84,54); g.closePath(); g.fill(); g.stroke();
    [[2,14],[45,4],[88,14]].forEach(([x,y])=>{ g.fillStyle="#F7F2E0"; g.beginPath(); g.arc(x,y,5,0,6.3); g.fill(); g.stroke(); });
    [["#E59BBE",24],["#7FB0DA",45],["#5AA36F",66]].forEach(([c,x])=>{ g.fillStyle=c; g.beginPath(); g.arc(x,46,5,0,6.3); g.fill(); }); });
  S.polaroid=(cap)=>sprite("pol"+cap,120,140,(g)=>{ g.fillStyle="#FFFFFF"; g.shadowColor="rgba(0,0,0,.25)"; g.shadowBlur=6; g.shadowOffsetY=2; g.fillRect(4,4,112,132); g.shadowColor="transparent";
    g.save(); g.beginPath(); g.rect(12,12,96,96); g.clip(); g.drawImage(photo(),-6,-6,132,132); g.restore();
    g.fillStyle="#1E4D2B"; g.font="italic 700 15px Georgia,serif"; g.textAlign="center"; g.fillText(cap,60,128); });
  S.cape=()=>sprite("cape",120,80,(g)=>{ g.fillStyle="#C0392B"; g.beginPath(); g.moveTo(110,10); g.quadraticCurveTo(60,0,4,30); g.quadraticCurveTo(30,44,8,70); g.quadraticCurveTo(70,64,110,50); g.closePath(); g.fill(); g.fillStyle="#E0B34A"; g.font="900 22px Georgia,serif"; g.fillText("M",60,44); });
  function qmark(){ const w=120,h=170, c=document.createElement("canvas"); c.width=w; c.height=h; const g=c.getContext("2d"); g.fillStyle="#000"; g.font="900 160px Georgia,serif"; g.textAlign="center"; g.textBaseline="middle"; g.fillText("?",w/2,h/2+6);
    const d=g.getImageData(0,0,w,h).data, out=[], sc=Math.min(innerWidth*0.62/120,innerHeight*0.42/170), ox=innerWidth/2-w*sc/2, oy=innerHeight*0.4-h*sc/2;
    for(let y=0;y<h;y+=6) for(let x=0;x<w;x+=6) if(d[(y*w+x)*4+3]>128) out.push([ox+x*sc,oy+y*sc]); return out; }

  let parts=[], t0=0, mode="", raf=0, dur=4000;
  const modes={
    /* ---------- Leslie: her photo bounces in big, pulses, then floats away ---------- */
    photoPop(){ parts.push({t:0}); for(let i=0;i<40;i++) parts.push({sp:1,x:innerWidth/2,y:innerHeight*0.42,vx:rnd(-6,6),vy:rnd(-8,-2),c:pick(GOLDS.concat(["#E59BBE","#7FB0DA"])),l:1,at:rnd(250,600)});
      return (p,dt)=>{ if(!faceReady()) return; const k=dt/dur;
        if(p.sp){ if(dt<p.at) return; p.vy+=0.18; p.x+=p.vx; p.y+=p.vy; p.l-=0.012; if(p.l<=0) return; ctx.globalAlpha=p.l; ctx.drawImage(S.star(p.c),p.x-6,p.y-6,12,12); return; }
        const cx=innerWidth/2, cy=innerHeight*0.42; let sc=k<0.25?easeOutBack(k/0.25):1+Math.sin((k-0.25)*14)*0.06; let y=cy,a=1; if(k>0.8){ const q=(k-0.8)/0.2; y=cy-q*240; a=1-q; }
        const sz=Math.min(innerWidth,innerHeight)*0.5*sc; ctx.globalAlpha=Math.max(0,a); ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(cx,y); ctx.rotate(Math.sin(k*10)*0.06); ctx.drawImage(S.face(),-sz/2,-sz/2,sz,sz); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- Leslie: a handful of her photos bounce around the screen like a screensaver ---------- */
    photoBounce(){ for(let i=0;i<6;i++) parts.push({x:rnd(70,innerWidth-70),y:rnd(90,innerHeight-90),vx:(Math.random()<.5?-1:1)*rnd(2.5,5),vy:(Math.random()<.5?-1:1)*rnd(2.5,5),s:rnd(70,120),r:rnd(0,6.3),vr:rnd(-.05,.05)});
      return (p,dt)=>{ if(!faceReady()) return; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; const h=p.s/2; if(p.x<h||p.x>innerWidth-h) p.vx*=-1; if(p.y<h||p.y>innerHeight-h) p.vy*=-1;
        ctx.globalAlpha=Math.max(0,Math.min(1,(dur-dt)/700)); ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.drawImage(S.face(),-h,-h,p.s,p.s); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- Leslie: Queen Mama. Her photo pops in, a gold crown drops on, gold glitter rains ---------- */
    mamaCrown(){ parts.push({kind:"face"}); for(let i=0;i<90;i++) parts.push({kind:"gl",x:rnd(0,innerWidth),y:rnd(-innerHeight*0.6,-10),vy:rnd(1.6,3.2),r:rnd(0,6),sz:rnd(4,8),c:pick(GOLDS),at:900});
      return (p,dt)=>{ if(!faceReady()) return; const k=dt/dur, fade=Math.max(0,Math.min(1,(dur-dt)/600));
        if(p.kind==="gl"){ if(dt<p.at) return; p.y+=p.vy; p.r+=0.09; ctx.globalAlpha=fade*(0.55+0.45*Math.abs(Math.sin(p.r*2))); ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.sz/2,-p.sz/4,p.sz,p.sz/2); ctx.setTransform(DPR,0,0,DPR,0,0); return; }
        const cx=innerWidth/2, cy=innerHeight*0.42, sz=Math.min(innerWidth,innerHeight)*0.48*(k<0.18?easeOutBack(k/0.18):1);
        ctx.globalAlpha=fade; ctx.drawImage(S.face(),cx-sz/2,cy-sz/2,sz,sz);
        const ck=Math.min(1,Math.max(0,(k-0.18)/0.14)), cw=sz*0.62, ch=cw*0.66, crownY=cy-sz/2-ch*0.55-(1-easeOutBack(ck))*innerHeight*0.4;
        if(ck>0){ ctx.drawImage(S.crown(),cx-cw/2,crownY,cw,ch); }
        if(k>0.34){ ctx.globalAlpha=fade*Math.min(1,(k-0.34)/0.1); ctx.fillStyle="#1E4D2B"; ctx.strokeStyle="#FFFFFF"; ctx.lineWidth=5; ctx.font="800 30px Georgia,serif"; ctx.textAlign="center";
          ctx.strokeText("Queen Mama 👑",cx,cy+sz/2+40); ctx.fillText("Queen Mama 👑",cx,cy+sz/2+40); } }; },

    /* ---------- Leslie: polaroids of her tumble in and land in a scattered pile ---------- */
    polaroidDrop(){ const caps=["Mama ♥","Mom-to-be","Feb 2027","Leslie ♥","Baby on board"]; caps.forEach((c,i)=>parts.push({c,at:i*380,x:innerWidth*(0.22+0.56*((i*37)%5)/4),y:innerHeight*(0.3+0.1*(i%3)),r0:rnd(-2.4,2.4),r1:rnd(-0.28,0.28)}));
      return (p,dt)=>{ if(!faceReady()) return; const t=(dt-p.at)/650; if(t<0) return; const e=Math.min(1,t), ee=1-Math.pow(1-e,3), fade=Math.max(0,Math.min(1,(dur-dt)/600));
        const y=-160+(p.y+160)*ee, r=p.r0+(p.r1-p.r0)*ee, sc=1.25-0.25*ee, w=Math.min(150,innerWidth*0.36)*sc, h=w*140/120;
        ctx.globalAlpha=fade; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x,y); ctx.rotate(r); ctx.drawImage(S.polaroid(p.c),-w/2,-h/2,w,h); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- Leslie: her face is a balloon, floating up with the hot air balloons ---------- */
    faceBalloon(){ parts.push({kind:"face",x:innerWidth/2,y:innerHeight+120}); for(let i=0;i<4;i++) parts.push({kind:"hab",x:(i<2?0.15+i*0.12:0.73+(i-2)*0.12)*innerWidth,y:innerHeight+rnd(60,300),v:rnd(1.8,2.6),s:rnd(.6,.85),sw:rnd(0,6),c:i%3});
      return (p,dt)=>{ if(!faceReady()) return; const fade=Math.min(1,(dur-dt)/600,dt/250);
        if(p.kind==="hab"){ p.y-=p.v; p.sw+=0.025; const w=64*p.s,h=100*p.s; ctx.globalAlpha=fade; ctx.drawImage(S.hab(p.c),p.x+Math.sin(p.sw)*10-w/2,p.y,w,h); return; }
        p.y-=3.3; const sw=Math.sin(dt/400)*14, x=p.x+sw, sz=Math.min(130,innerWidth*0.34);
        ctx.globalAlpha=fade; ctx.strokeStyle="rgba(30,77,43,.6)"; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(x,p.y+sz/2); ctx.quadraticCurveTo(x+12,p.y+sz/2+50,x-6,p.y+sz/2+110); ctx.stroke();
        ctx.fillStyle="#1E4D2B"; ctx.beginPath(); ctx.moveTo(x-7,p.y+sz/2+8); ctx.lineTo(x+7,p.y+sz/2+8); ctx.lineTo(x,p.y+sz/2-2); ctx.fill();
        ctx.drawImage(S.face(),x-sz/2,p.y-sz/2,sz,sz);
        if(p.y<innerHeight*0.62){ ctx.fillStyle="#1E4D2B"; ctx.strokeStyle="#FFFFFF"; ctx.lineWidth=5; ctx.font="800 24px Georgia,serif"; ctx.textAlign="center"; ctx.strokeText("Up, up & away! 🎈",innerWidth/2,innerHeight*0.12); ctx.fillText("Up, up & away! 🎈",innerWidth/2,innerHeight*0.12); } }; },

    /* ---------- Leslie: Super Mama flies across with a cape and speed lines ---------- */
    superMama(){ parts.push({kind:"hero"}); for(let i=0;i<14;i++) parts.push({kind:"line",y:rnd(-40,40),len:rnd(40,120),off:rnd(0,200)});
      return (p,dt)=>{ if(!faceReady()) return; const k=dt/dur, x=-160+k*(innerWidth+320), y=innerHeight*0.45+Math.sin(k*8)*30, sz=Math.min(120,innerWidth*0.32);
        if(p.kind==="line"){ ctx.globalAlpha=0.5; ctx.strokeStyle="#E0B34A"; ctx.lineWidth=3; ctx.lineCap="round"; const lx=x-sz*0.9-p.off; ctx.beginPath(); ctx.moveTo(lx,y+p.y); ctx.lineTo(lx-p.len,y+p.y); ctx.stroke(); return; }
        ctx.globalAlpha=1; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(x,y); ctx.rotate(Math.sin(k*8)*0.12);
        const flap=Math.sin(dt/90)*0.08; ctx.save(); ctx.rotate(flap); ctx.drawImage(S.cape(),-sz*1.55,-sz*0.25,sz*1.4,sz*0.95); ctx.restore();
        ctx.drawImage(S.face(),-sz/2,-sz/2,sz,sz); ctx.setTransform(DPR,0,0,DPR,0,0);
        if(k>0.15&&k<0.9){ ctx.globalAlpha=Math.min(1,(k-0.15)/0.1,(0.9-k)/0.1); ctx.fillStyle="#C0392B"; ctx.strokeStyle="#FFFFFF"; ctx.lineWidth=5; ctx.font="900 30px Georgia,serif"; ctx.textAlign="center"; ctx.strokeText("SUPER MAMA!",innerWidth/2,innerHeight*0.2); ctx.fillText("SUPER MAMA!",innerWidth/2,innerHeight*0.2); } }; },

    /* ---------- Leslie: blue and pink hearts orbit her photo, then burst outward ---------- */
    heartOrbit(){ parts.push({kind:"face"}); for(let i=0;i<18;i++) parts.push({kind:"heart",a:i/18*6.283,c:i%2?"#E59BBE":"#7FB0DA",rr:rnd(0.95,1.1)});
      return (p,dt)=>{ if(!faceReady()) return; const k=dt/dur, cx=innerWidth/2, cy=innerHeight*0.42, R=Math.min(innerWidth,innerHeight)*0.26, fade=Math.max(0,Math.min(1,(dur-dt)/500));
        if(p.kind==="face"){ const sz=R*1.45*(k<0.2?easeOutBack(k/0.2):1+Math.sin(dt/200)*0.03); ctx.globalAlpha=fade; ctx.drawImage(S.face(),cx-sz/2,cy-sz/2,sz,sz); return; }
        const ang=p.a+dt/700, rad=k<0.72?R*p.rr*Math.min(1,k/0.2):R*p.rr+(k-0.72)*innerWidth*2.2;
        ctx.globalAlpha=fade; ctx.fillStyle=p.c; ctx.font="26px serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(p.c==="#E59BBE"?"💗":"💙",cx+Math.cos(ang)*rad,cy+Math.sin(ang)*rad); ctx.textBaseline="alphabetic"; }; },

    /* ---------- Leslie: she rides the lead elephant in the parade ---------- */
    elephantRide(){ const y=innerHeight*0.84; for(let i=0;i<3;i++) parts.push({i,x:-140-i*130,s:i===0?1.6:1.15-i*0.07});
      return (p,dt)=>{ if(!faceReady()) return; const k=dt/dur, x=p.x+k*(innerWidth+520), bob=Math.abs(Math.sin(dt/150+p.i))*4, w=86*p.s, h=70*p.s;
        ctx.globalAlpha=1; ctx.drawImage(S.elephant(),x-w/2,y-h-bob,w,h);
        if(p.i===0){ const fs=w*0.5; ctx.drawImage(S.face(),x-w*0.12-fs/2,y-h-bob-fs*0.72,fs,fs);
          if(k>0.1&&k<0.9){ ctx.globalAlpha=Math.min(1,(k-0.1)/0.1,(0.9-k)/0.1); ctx.fillStyle="#1E4D2B"; ctx.strokeStyle="#FFFFFF"; ctx.lineWidth=5; ctx.font="800 26px Georgia,serif"; ctx.textAlign="center"; ctx.strokeText("Mama's on her way! 🐘",innerWidth/2,innerHeight*0.3); ctx.fillText("Mama's on her way! 🐘",innerWidth/2,innerHeight*0.3); } } }; },

    /* ---------- 1. Elephant parade: little elephants march across, trumpeting sparkles ---------- */
    elephantParade(){ const n=4, y=innerHeight*0.86;
      for(let i=0;i<n;i++) parts.push({kind:"ele",i,x:-120-i*120,s:i===0?1.45:1.15-i*0.07});
      return (p,dt)=>{ const k=dt/dur;
        if(p.kind==="spark"){ p.vy+=0.12; p.x+=p.vx; p.y+=p.vy; p.l-=0.02; if(p.l<=0) return; ctx.globalAlpha=p.l; ctx.drawImage(S.star(p.c),p.x-6,p.y-6,12,12); return; }
        const x=p.x+k*(innerWidth+560), bob=Math.abs(Math.sin(dt/150+p.i))*4;
        ctx.globalAlpha=1; const sp=S.elephant(), w=86*p.s, h=70*p.s; ctx.drawImage(sp,x-w/2,y-h-bob,w,h);
        if(p.i===0&&F.n%5===0&&x>0&&x<innerWidth) parts.push({kind:"spark",x:x+w*0.45,y:y-h*0.62-bob,vx:rnd(1.2,3.4),vy:rnd(-4.5,-2.5),l:1,c:pick(GOLDS)}); }; },

    /* ---------- 2. Balloon voyage: striped hot air balloons drift up past soft clouds ---------- */
    balloonVoyage(){ for(let i=0;i<3;i++) parts.push({kind:"cloud",x:rnd(-40,innerWidth),y:rnd(innerHeight*0.15,innerHeight*0.7),v:rnd(.25,.5),s:rnd(.8,1.3)});
      for(let i=0;i<5;i++) parts.push({kind:"hab",x:(i+0.5)*innerWidth/5+rnd(-20,20),y:innerHeight+rnd(30,260),v:rnd(1.6,2.6),s:rnd(.7,1.05),sw:rnd(0,6),c:i%3});
      return (p,dt)=>{ const fade=Math.min(1,(dur-dt)/600,dt/250);
        if(p.kind==="cloud"){ p.x+=p.v; ctx.globalAlpha=0.75*fade; ctx.drawImage(S.cloud(),p.x,p.y,120*p.s,56*p.s); return; }
        p.y-=p.v; p.sw+=0.025; const w=64*p.s, h=100*p.s; ctx.globalAlpha=fade; ctx.drawImage(S.hab(p.c),p.x+Math.sin(p.sw)*10-w/2,p.y,w,h); }; },

    /* ---------- 3. Ball fireworks: basketballs launch and burst into gold stars ---------- */
    ballFireworks(){ for(let i=0;i<4;i++) parts.push({kind:"ball",at:i*520,x:innerWidth*(0.2+0.2*i)+rnd(-20,20),ty:innerHeight*rnd(0.18,0.38),done:false});
      return (p,dt)=>{
        if(p.kind==="star"){ p.vy+=0.07; p.vx*=0.985; p.x+=p.vx; p.y+=p.vy; p.l-=0.013; if(p.l<=0) return; ctx.globalAlpha=Math.min(1,p.l*1.5); ctx.drawImage(S.star(p.c),p.x-7,p.y-7,14,14); return; }
        const t=(dt-p.at)/700; if(t<0) return;
        if(t<1){ const y=innerHeight+20-(innerHeight+20-p.ty)*(1-(1-t)*(1-t)); ctx.globalAlpha=1; ctx.drawImage(S.ball(),p.x-14,y-14,28,28);
          ctx.globalAlpha=0.35; ctx.drawImage(S.glow("#E0B34A"),p.x-10,y+8,20,40); return; }
        if(!p.done){ p.done=true; for(let i=0;i<34;i++){ const a=i/34*6.283, v=rnd(2.5,5.2); parts.push({kind:"star",x:p.x,y:p.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:pick(GOLDS.concat(["#5AA36F","#FFFFFF"]))}); } } }; },

    /* ---------- 4. Tiny footprints: baby steps patter across the screen ---------- */
    footprints(){ const steps=16; for(let i=0;i<steps;i++){ const k=i/(steps-1); parts.push({at:i*190,x:innerWidth*(0.06+0.88*k),y:innerHeight*(0.72-0.38*k)+Math.sin(k*7)*30+(i%2?14:-14),r:-0.5+(i%2?0.12:-0.12),left:i%2===0}); }
      return (p,dt)=>{ const t=dt-p.at; if(t<0) return; const a=Math.min(1,t/160)*Math.max(0,Math.min(1,(dur-dt)/700));
        const pop=t<160?0.6+0.4*(t/160):1; ctx.globalAlpha=a; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.scale(p.left?-pop:pop,pop);
        ctx.drawImage(S.foot(),-12,-18,24,36); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- 5. Stork delivery: a stork glides across with a bundle, leaving a sparkle trail ---------- */
    storkDelivery(){ parts.push({kind:"stork"});
      return (p,dt)=>{ const k=dt/dur;
        if(p.kind==="tr"){ p.l-=0.02; p.y+=0.4; if(p.l<=0) return; ctx.globalAlpha=p.l; ctx.drawImage(S.star(p.c),p.x-5,p.y-5,10,10); return; }
        const x=-200+k*(innerWidth+400), y=innerHeight*0.4+Math.sin(k*9)*22, flap=Math.sin(dt/110);
        ctx.globalAlpha=1; ctx.drawImage(S.stork(flap>0?0:1),x-95,y-62,190,142);
        if(F.n%2===0) parts.push({kind:"tr",x:x-70+rnd(-8,8),y:y+40+rnd(-8,8),l:1,c:pick(GOLDS.concat(["#FFFFFF"]))}); }; },

    /* ---------- 6. Clothesline: little onesies and bibs clip on and swing ---------- */
    clothesline(){ const items=7; for(let i=0;i<items;i++) parts.push({kind:"cloth",i,at:250+i*260,x:innerWidth*(0.1+0.8*i/(items-1)),c:i%4});
      return (p,dt)=>{ const sag=(x)=>{ const u=(x/innerWidth); return 64+Math.sin(u*Math.PI)*36; }; const fade=Math.max(0,Math.min(1,(dur-dt)/600));
        if(p.i===0&&F.line!==F.n){ F.line=F.n; ctx.globalAlpha=0.8*fade; ctx.strokeStyle="#8E8A45"; ctx.lineWidth=2; ctx.beginPath(); for(let x=0;x<=innerWidth;x+=16) ctx.lineTo(x,sag(x)); ctx.stroke(); }
        const t=dt-p.at; if(t<0) return; const drop=Math.min(1,t/300), y=sag(p.x)-30*(1-drop), sw=Math.sin(t/180)*Math.exp(-t/900)*0.5;
        ctx.globalAlpha=fade*drop; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x,y); ctx.rotate(sw); ctx.drawImage(S.onesie(p.c),-24,-4,48,52); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- 7. Reveal smoke: blue and pink clouds billow in and swirl into a surprise (no hints!) ---------- */
    revealSmoke(){ for(let i=0;i<36;i++){ const left=i%2===0; parts.push({x:left?-20:innerWidth+20,y:innerHeight+10,vx:(left?1:-1)*rnd(2,4.6),vy:rnd(-5.5,-2.5),s:rnd(50,110),c:left?"#7FB0DA":"#E59BBE",at:rnd(0,1400),g:rnd(0,1)}); }
      for(let i=0;i<40;i++) parts.push({glit:1,x:rnd(0,innerWidth),y:rnd(innerHeight*0.2,innerHeight*0.8),at:rnd(1500,3200),c:pick(["#FFFFFF","#E0B34A","#C9B4E6"])});
      return (p,dt)=>{ const t=dt-p.at; if(t<0) return; const fade=Math.max(0,Math.min(1,(dur-dt)/800));
        if(p.glit){ const tw=Math.abs(Math.sin(t/120)); ctx.globalAlpha=fade*tw; ctx.drawImage(S.star(p.c),p.x-6,p.y-6,12,12); return; }
        p.x+=p.vx; p.y+=p.vy; p.vx*=0.985; p.vy*=0.985; p.s+=0.6; ctx.globalAlpha=0.36*fade*Math.min(1,t/300); ctx.drawImage(S.puff(p.c),p.x-p.s/2,p.y-p.s/2,p.s,p.s); }; },

    /* ---------- 8. Question mark: blue & pink sparkles gather into a big "?" then burst ---------- */
    questionSparkle(){ const pts=qmark(); pts.forEach((q,i)=>parts.push({tx:q[0],ty:q[1],x:rnd(0,innerWidth),y:innerHeight+rnd(0,120),c:i%2?"#7FB0DA":"#E59BBE",vx:0,vy:0}));
      return (p,dt)=>{ const k=dt/dur; let a=1;
        if(k<0.55){ const e=Math.min(1,k/0.5); const ee=1-Math.pow(1-e,3); p.cx=p.x+(p.tx-p.x)*ee; p.cy=p.y+(p.ty-p.y)*ee; }
        else if(k<0.7){ p.cx=p.tx+Math.sin(dt/90+p.tx)*1.5; p.cy=p.ty; }
        else { if(!p.vx&&!p.vy){ const a2=Math.atan2(p.ty-innerHeight*0.4,p.tx-innerWidth/2); p.vx=Math.cos(a2)*rnd(2,6); p.vy=Math.sin(a2)*rnd(2,6); } p.cx=(p.cx||p.tx)+p.vx; p.cy=(p.cy||p.ty)+p.vy; p.vy+=0.08; a=Math.max(0,1-(k-0.7)/0.3); }
        ctx.globalAlpha=a; ctx.drawImage(S.star(p.c),p.cx-6,p.cy-6,12,12); }; },

    /* ---------- 9. Gold glitter: a classy shimmer of gold flakes with a light sweep ---------- */
    goldGlitter(){ for(let i=0;i<150;i++) parts.push({x:rnd(0,innerWidth),y:rnd(-innerHeight*0.7,-10),vy:rnd(1.8,3.6),sw:rnd(0,6),sz:rnd(4,9),r:rnd(0,6),c:pick(GOLDS)});
      return (p,dt)=>{ const fade=Math.max(0,Math.min(1,(dur-dt)/700));
        if(p===parts[0]&&F.sweep!==F.n){ F.sweep=F.n; const sx=(dt/dur)*(innerWidth*1.6)-innerWidth*0.3; ctx.globalAlpha=0.22*fade; ctx.drawImage(S.sweep(),sx-160,0,320,innerHeight); }
        p.y+=p.vy; p.sw+=0.05; p.r+=0.08; const glint=0.55+0.45*Math.abs(Math.sin(p.r*2));
        ctx.globalAlpha=fade*glint; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.translate(p.x+Math.sin(p.sw)*8,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.sz/2,-p.sz/4,p.sz,p.sz/2); ctx.setTransform(DPR,0,0,DPR,0,0); }; },

    /* ---------- 10. Aurora night: soft green, gold and lavender ribbons with twinkling stars ---------- */
    aurora(){ parts.push({kind:"sky"}); for(let i=0;i<50;i++) parts.push({kind:"tw",x:rnd(0,innerWidth),y:rnd(0,innerHeight*0.55),ph:rnd(0,6),c:pick(["#FFFFFF","#F3E6A6","#D9CCF2"])});
      return (p,dt)=>{ const fade=Math.max(0,Math.min(1,(dur-dt)/900,dt/500));
        if(p.kind==="sky"){ const bands=[["rgba(90,163,111,","#5AA36F"],["rgba(224,179,74,",""],["rgba(185,160,230,",""]];
          bands.forEach((b,j)=>{ const base=innerHeight*(0.14+j*0.09); ctx.globalAlpha=fade; const g=ctx.createLinearGradient(0,base-70,0,base+90); g.addColorStop(0,b[0]+"0)"); g.addColorStop(0.5,b[0]+"0.55)"); g.addColorStop(1,b[0]+"0)"); ctx.fillStyle=g;
            ctx.beginPath(); ctx.moveTo(0,base+90); for(let x=0;x<=innerWidth+20;x+=20){ ctx.lineTo(x,base+Math.sin(x/90+dt/600+j*1.7)*26+Math.sin(x/37-dt/900)*9); } ctx.lineTo(innerWidth,base+90); ctx.closePath(); ctx.fill(); }); return; }
        const tw=0.4+0.6*Math.abs(Math.sin(dt/300+p.ph)); ctx.globalAlpha=fade*tw; ctx.drawImage(S.star(p.c),p.x-5,p.y-5,10,10); }; },

    hoopSwish(){ const hx=innerWidth*0.76, hy=innerHeight*0.22;
      for(let i=0;i<3;i++) parts.push({kind:"ball",delay:i*550,life:1400,made:false,seed:rnd(-.4,.4)});
      return (p,dt)=>{ if(F.hoop!==F.n){ F.hoop=F.n; drawHoop(hx,hy); }
        if(p.kind==="burst"){ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.life-=0.018; if(p.life<=0) return; ctx.globalAlpha=Math.max(0,p.life); ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,3.2,0,6.3); ctx.fill(); return; }
        const local=dt-p.delay; if(local<0) return;
        if(local>p.life){ if(!p.made){ p.made=true; for(let k=0;k<20;k++) parts.push({kind:"burst",x:hx+18,y:hy,vx:rnd(-4.5,4.5),vy:rnd(-6,-1),g:0.25,c:pick(C)}); }
          const tt=local-p.life; if(tt<650){ ctx.globalAlpha=1-tt/650; ctx.fillStyle="#C8C372"; ctx.font="800 30px Georgia,serif"; ctx.textAlign="center"; ctx.fillText("SWISH!",hx+18,hy-56); } return; }
        const t=local/p.life; const x0=innerWidth*0.08,y0=innerHeight*0.92; const cx=(x0+hx+18)/2, cy=Math.min(y0,hy)-170;
        const x=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*(hx+18), y=(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*hy;
        drawBall(x,y,t*9+p.seed); }; },
    jumpShot(){ const hx=innerWidth*0.78, hy=innerHeight*0.22, sx=innerWidth*0.16, gy=innerHeight*0.8;
      const relX=sx+26, relY=gy-76; const crouchEnd=0.16, releaseT=0.32, flightEnd=0.8;
      parts.push({kind:"player",made:false});
      return (p,dt)=>{ if(F.hoop!==F.n){ F.hoop=F.n; drawHoop(hx,hy); }
        if(p.kind==="burst"){ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.life-=0.018; if(p.life<=0) return; ctx.globalAlpha=Math.max(0,p.life); ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,3.2,0,6.3); ctx.fill(); return; }
        const k=dt/dur; let squat=0,armRaise=0,jumpY=0;
        if(k<crouchEnd) squat=k/crouchEnd;
        else if(k<releaseT){ const q=(k-crouchEnd)/(releaseT-crouchEnd); squat=1-q; armRaise=q; jumpY=-q*26; }
        else if(k<flightEnd) armRaise=1;
        else armRaise=Math.max(0,1-(k-flightEnd)/(1-flightEnd));
        ctx.save(); ctx.globalAlpha=1; ctx.translate(sx,gy+jumpY);
        ctx.strokeStyle="#1E4D2B"; ctx.lineWidth=8; ctx.lineCap="round";
        const bend=squat*12; ctx.beginPath(); ctx.moveTo(-10,36-bend*0.4); ctx.lineTo(-10,68); ctx.moveTo(10,36-bend*0.4); ctx.lineTo(10,68); ctx.stroke();
        ctx.fillStyle="#1E4D2B"; ctx.beginPath(); (ctx.roundRect?ctx.roundRect(-16,-10,32,48,10):ctx.rect(-16,-10,32,48)); ctx.fill();
        ctx.fillStyle="#F0C89A"; ctx.beginPath(); ctx.arc(0,-24,12,0,6.3); ctx.fill();
        ctx.strokeStyle="#1E4D2B"; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(-16,0); ctx.lineTo(-26,24); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(16,0); ctx.quadraticCurveTo(22,-armRaise*22,16+armRaise*10,-armRaise*46-4); ctx.stroke();
        ctx.restore();
        if(k<releaseT){ drawBall(sx+16+armRaise*10, gy+jumpY-armRaise*46-4, k*6); return; }
        if(k<flightEnd){ const t=(k-releaseT)/(flightEnd-releaseT); const cx=(relX+hx+18)/2, cy=Math.min(relY,hy)-140;
          const bx=(1-t)*(1-t)*relX+2*(1-t)*t*cx+t*t*(hx+18), by=(1-t)*(1-t)*relY+2*(1-t)*t*cy+t*t*hy;
          drawBall(bx,by,t*9); if(t>0.97&&!p.made){ p.made=true; for(let n=0;n<20;n++) parts.push({kind:"burst",x:hx+18,y:hy,vx:rnd(-4.5,4.5),vy:rnd(-6,-1),g:0.25,c:pick(C)}); }
          return; }
        if(!p.textAt) p.textAt=dt; const tt=dt-p.textAt; if(tt<800){ ctx.globalAlpha=Math.max(0,1-tt/800); ctx.fillStyle="#C8C372"; ctx.font="800 30px Georgia,serif"; ctx.textAlign="center"; ctx.fillText("SWISH!",hx+18,hy-56); } }; },
  };
  // older names still used around the app (boy/girl vote, suggestions) map to the new set
  const ALIAS={confetti:"goldGlitter",hearts:"questionSparkle",sparkles:"goldGlitter",balloons:"balloonVoyage",fireworks:"ballFireworks"};
  function run(which){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf); parts=[]; F.n=0; fit();
    let last=null; try{ last=localStorage.getItem("bp-party"); }catch{}
    which=ALIAS[which]||which; mode=modes[which]?which:pick(Object.keys(modes).filter(m=>m!==last)); try{ localStorage.setItem("bp-party",mode); }catch{}
    const draw=modes[mode](); t0=performance.now();
    const loop=()=>{ const dt=performance.now()-t0; F.n++; ctx.setTransform(DPR,0,0,DPR,0,0); ctx.clearRect(0,0,innerWidth,innerHeight); ctx.globalAlpha=1;
      for(let i=0;i<parts.length;i++) draw(parts[i],dt);
      if(dt<dur) raf=requestAnimationFrame(loop); else { ctx.setTransform(DPR,0,0,DPR,0,0); ctx.clearRect(0,0,innerWidth,innerHeight); parts=[]; } };
    raf=requestAnimationFrame(loop);
  }
  window.party=run; window.__partyModes=()=>Object.keys(modes);
  // the opening celebration waits until the app has finished drawing, so the two don't fight for the phone
  addEventListener("load",()=>{ const go=()=>{ if(!document.hidden) run(); }; if("requestIdleCallback" in window) requestIdleCallback(()=>setTimeout(go,250),{timeout:1800}); else setTimeout(go,900); });
})();
