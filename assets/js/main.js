  // Mouse gradient on project cards
  document.querySelectorAll('.project-card').forEach(card=>{
    card.addEventListener('mousemove',e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mouse-x',((e.clientX-r.left)/r.width*100)+'%');
      card.style.setProperty('--mouse-y',((e.clientY-r.top)/r.height*100)+'%');
    });
  });

  // Scroll reveal
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';}});
  },{threshold:.1});
  document.querySelectorAll('.skill-card,.project-card,.exp-item').forEach(el=>{
    el.style.opacity='0';el.style.transform='translateY(20px)';
    el.style.transition='opacity .5s ease,transform .5s ease';
    obs.observe(el);
  });

  // Matrix rain inside avatar window
  (function(){
    const c=document.getElementById('matrixCanvas');
    if(!c)return;
    const ctx=c.getContext('2d');
    const W=c.width=380,H=c.height=520;
    const COLS=Math.floor(W/12);
    const drops=Array.from({length:COLS},()=>Math.random()*H/14|0);
    const chars='01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    function draw(){
      ctx.fillStyle='rgba(0,0,0,0.09)';
      ctx.fillRect(0,0,W,H);
      for(let i=0;i<COLS;i++){
        const bright=Math.random()>.93;
        ctx.fillStyle=bright?'rgba(180,255,220,0.95)':'rgba(0,229,160,0.5)';
        ctx.font=(bright?'bold ':'')+`11px monospace`;
        ctx.fillText(chars[Math.random()*chars.length|0],i*12,drops[i]*14);
        if(drops[i]*14>H&&Math.random()>.96)drops[i]=0;
        drops[i]++;
      }
    }
    setInterval(draw,55);
  })();

  // Electric grid surges on background
  (function(){
    const canvas=document.getElementById('pulse-canvas');
    if(!canvas)return;
    const ctx=canvas.getContext('2d');
    let W,H;
    const GRID=60;
    function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
    resize();
    window.addEventListener('resize',resize);
    class Surge{
      constructor(){this.init();}
      init(){
        const cols=Math.floor(W/GRID)+2;
        const rows=Math.floor(H/GRID)+2;
        this.x=Math.floor(Math.random()*cols)*GRID;
        this.y=Math.floor(Math.random()*rows)*GRID;
        this.dir=Math.floor(Math.random()*4);
        this.speed=1.2+Math.random()*2;
        this.color=Math.random()>.65?'0,102,255':'0,229,160';
        this.width=Math.random()>.5?1.5:1;
        this.alpha=0.3+Math.random()*0.25;
        this.history=[];
        this.distToTurn=(1+Math.floor(Math.random()*4))*GRID;
        this.traveled=0;
        this.offCount=0;
      }
      dx(){return this.dir===0?1:this.dir===2?-1:0}
      dy(){return this.dir===1?1:this.dir===3?-1:0}
      update(){
        this.history.push({x:this.x,y:this.y});
        if(this.history.length>10*GRID/this.speed)this.history.shift();
        this.x+=this.dx()*this.speed;
        this.y+=this.dy()*this.speed;
        this.traveled+=this.speed;
        const snapX=Math.round(this.x/GRID)*GRID;
        const snapY=Math.round(this.y/GRID)*GRID;
        const near=Math.abs(this.x-snapX)<this.speed+1&&Math.abs(this.y-snapY)<this.speed+1;
        if(near&&this.traveled>=this.distToTurn){
          this.x=snapX;this.y=snapY;this.traveled=0;
          this.distToTurn=(1+Math.floor(Math.random()*4))*GRID;
          const perp=this.dir%2===0?[1,3]:[0,2];
          const choices=Math.random()>.35?[...perp]:[this.dir,...perp];
          this.dir=choices[Math.floor(Math.random()*choices.length)];
        }
        const pad=GRID*2;
        if(this.x<-pad||this.x>W+pad||this.y<-pad||this.y>H+pad){
          this.offCount++;
          if(this.offCount>40)this.init();
        }else{this.offCount=0;}
      }
      draw(){
        const h=this.history;
        if(h.length<2)return;
        for(let i=1;i<h.length;i++){
          const t=i/h.length;
          ctx.beginPath();
          ctx.moveTo(h[i-1].x,h[i-1].y);
          ctx.lineTo(h[i].x,h[i].y);
          ctx.strokeStyle=`rgba(${this.color},${t*this.alpha})`;
          ctx.lineWidth=this.width;
          ctx.shadowColor=`rgba(${this.color},.6)`;
          ctx.shadowBlur=t>0.7?5:0;
          ctx.stroke();
        }
        ctx.shadowBlur=0;
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.width+1,0,Math.PI*2);
        ctx.fillStyle=`rgba(${this.color},${this.alpha})`;
        ctx.shadowColor=`rgba(${this.color},1)`;
        ctx.shadowBlur=8;
        ctx.fill();
        ctx.shadowBlur=0;
        const sx=Math.round(this.x/GRID)*GRID;
        const sy=Math.round(this.y/GRID)*GRID;
        if(Math.abs(this.x-sx)<4&&Math.abs(this.y-sy)<4){
          ctx.beginPath();
          ctx.arc(sx,sy,3,0,Math.PI*2);
          ctx.fillStyle=`rgba(${this.color},${this.alpha*.8})`;
          ctx.shadowColor=`rgba(${this.color},1)`;
          ctx.shadowBlur=10;
          ctx.fill();
          ctx.shadowBlur=0;
        }
      }
    }
    const surges=[];
    const COUNT=18;
    for(let i=0;i<COUNT;i++){
      const s=new Surge();
      for(let j=0;j<Math.floor(Math.random()*200);j++)s.update();
      surges.push(s);
    }
    function loop(){
      ctx.clearRect(0,0,W,H);
      surges.forEach(s=>{s.update();s.draw();});
      requestAnimationFrame(loop);
    }
    loop();
  })();
