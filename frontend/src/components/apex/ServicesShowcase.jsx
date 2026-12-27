import React, { useEffect, useRef } from 'react';
import './servicesShowcase.css';

function startServicesShowcase(root) {
  if (!root || root.dataset.axReady === '1') return () => {};
  root.dataset.axReady = '1';

  let alive = true;
  let filmStop = 0;
  let io;
  let ro;
  let m;
  let vid;
  let tabs;
  let url;

  const MEDIA='/services-films/', SITE='';
  // name, description (as on the website), page, film start in seconds, icon on a 24x24 grid
  const S=[
   ['Workflow Automation','We connect the apps you already use so repetitive tasks, like copying details from one place to another, happen automatically.','workflow-automation',3,'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 11v4a2 2 0 0 0 2 2h4M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z'],
   ['AI Chatbots & Agents','AI assistants that answer common customer questions, collect enquiry details and pass anything complex on to you.','ai-chatbots-agents',3,'M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM2 14h2M20 14h2M15 13v2M9 13v2'],
   ['Document Intelligence','AI that reads invoices, receipts, contracts and forms, picks out the details you need and saves them where they belong.','document-intelligence',3,'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8'],
   ['CRM & Sales Automation','Keep track of every lead and customer automatically, with follow-ups sent on time and your contact list kept up to date.','crm-sales-automation',3,'M16 7h6v6M22 7l-8.500 8.500-5-5L2 17'],
   ['Reporting & Analytics','Your key numbers gathered into one simple dashboard that updates itself. No more building spreadsheets by hand.','reporting-analytics',3,'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3'],
   ['Custom Integrations','When your apps don’t connect on their own, we build a custom link between them so information flows automatically.','custom-integrations',3,'M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1zM17 21v-2M19 14V6.500a3.500 3.500 0 0 0-7 0v11a3.500 3.500 0 0 1-7 0V10M21 21v-2M3 5V3M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2zM7 5V3']
  ];
  const MARK='data:image/png;base64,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';
  const I={pause:'M9 5v14M15 5v14',play:'M7 4l13 8-13 8z'};
  const $=s=>root.querySelector(s),stage=$('.stage'),info=$('.info'),view=$('.view'),cv=$('canvas'),pp=$('.pp'),g=cv.getContext('2d');tabs=$('.tabs');vid=$('video');
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  tabs.innerHTML='';
  tabs.innerHTML=S.map((s,i)=>`<button type="button" role="tab" id="ax${i+1}" aria-controls="axinfo" aria-selected="false" tabindex="${i?-1:0}">${s[0].replace('&','&amp;')}</button>`).join('');
  const btn=[...tabs.children];
  let cur=0,paused=calm,seen=true,film=0,demo=0;

  /* particles */
  const N=4800,P=Array.from({length:N},()=>({r:Math.random(),q:Math.random()-.5,z:(Math.random()-.5)*.16,s:1.1+Math.random()*1.7}));
  let shapes=[],from=null,to=null,t0=0,raf=0,clock=0,last=0;
  function sample(draw){
   const n=220,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});draw(x,n);
   const d=x.getImageData(0,0,n,n).data,h=[];for(let i=0;i<n*n;i++)if(d[i*4+3]>120)h.push(i);
   return P.map(()=>{const i=h[Math.random()*h.length|0];return[(i%n+Math.random())/n-.5,((i/n|0)+Math.random())/n-.5]});
  }
  const icon=d=>sample((x,n)=>{x.scale(n/24,n/24);x.lineWidth=1.7;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(d))});
  const ease=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2;
  function pos(i,p){
   const a=from[i],b=to[i],o=P[i],k=ease(Math.min(1,Math.max(0,p*1.35-o.r*.35))),w=Math.sin(k*Math.PI)*.34;
   return[a[0]+(b[0]-a[0])*k+w*o.q,a[1]+(b[1]-a[1])*k+w*(o.r-.5)*.9,k];
  }
  function morph(i){
   if(!shapes.length)return;
   const p=Math.min(1,(clock-t0)/.95);from=to?P.map((_,k)=>pos(k,p)):shapes[0];to=shapes[i];t0=clock;if(calm)from=to;wake();
  }
  function draw(now){
   raf=0;const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!paused||clock-t0<1.1||cur&&!film)clock+=dt;
   const w=view.clientWidth,r=Math.min(2,devicePixelRatio||1),W=Math.round(w*r);if(cv.width!==W)cv.width=cv.height=W;
   g.clearRect(0,0,W,W);const p=(clock-t0)/.95,yaw=calm?0:Math.sin(clock*.7)*.55,C=Math.cos(yaw),Z=Math.sin(yaw),sc=W*.66,light=cur===6;
   const col=light?['#1010ff','#3a49ff','#021048']:['#fff','#8fb4ff','#3148ff'];
   for(let c=0;c<3;c++){g.fillStyle=col[c];g.globalAlpha=c?.85:.95;g.beginPath();
    for(let i=c;i<N;i+=3){const o=P[i],q=pos(i,p),f=1/(1-(o.z*C-q[0]*Z)*.5),x=(q[0]*C+o.z*Z)*f,y=q[1]*f,z=o.s*W/620*f;g.rect(W/2+x*sc-z/2,W/2+y*sc-z/2,z,z)}g.fill()}
   g.globalAlpha=1;
   if(!cur&&!paused&&clock-t0>2.7){demo=(demo+1)%7;btn.forEach((b,i)=>b.classList.toggle('on',i+1===demo));morph(demo)}
   if(cur&&!film&&p>1.35&&vid.readyState>1&&!vid.seeking){film=1;view.classList.add('film');if(!paused)vid.play().catch(()=>{});filmStop=setTimeout(()=>{filmStop=0;if(alive&&film&&raf){cancelAnimationFrame(raf);raf=0}},700)}
   wake();
  }
  function wake(){if(!raf&&seen)raf=requestAnimationFrame(draw)}

  /* films: fetched once each, so replays and seeking are instant */
  url={};
  function load(i){return url[i]||(url[i]=fetch(MEDIA+i+'.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(new Blob([b],{type:'video/mp4'}))).catch(()=>MEDIA+i+'.mp4'))}
  function pick(i,focus){
   btn.forEach((b,k)=>{b.setAttribute('aria-selected',k+1===i);b.classList.toggle('on',k+1===i);b.tabIndex=k+1===i?0:-1});
   if(focus)btn[i-1].focus();
   if(cur===i)return;
   cur=i;film=0;view.classList.remove('film');vid.pause();stage.dataset.s=i;
   const s=S[i-1];info.setAttribute('aria-labelledby','ax'+i);info.classList.remove('in');
   info.innerHTML=`<p>${s[1]}</p><div class="go"><a class="b" href="${SITE}/contact">Book your consultation</a><a href="${SITE}/services/${s[2]}">Learn more</a></div>`;void info.offsetWidth;info.classList.add('in');
   morph(i);
   load(i).then(u=>{if(!alive||cur!==i)return;vid.src=u;vid.load();vid.addEventListener('loadedmetadata',()=>{if(!alive||cur!==i)return;vid.currentTime=s[3];if(!paused)vid.play().catch(()=>{})},{once:true});load(i%6+1)});
  }
  let wait;
  btn.forEach((b,k)=>{
   b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(wait);wait=setTimeout(()=>pick(k+1),110)});
   b.addEventListener('pointerleave',()=>clearTimeout(wait));
   b.addEventListener('click',()=>{clearTimeout(wait);pick(k+1)});
  });
  tabs.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();pick(((cur||(d>0?0:1))-1+d+6)%6+1,true)});

  function ui(){pp.innerHTML=svg(paused?I.play:I.pause);pp.setAttribute('aria-label',paused?'Play':'Pause')}
  pp.addEventListener('click',()=>{paused=!paused;if(film)paused?vid.pause():vid.play().catch(()=>{});ui()});
  ui();
  io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen){vid.pause();cancelAnimationFrame(raf);raf=0}else{if(film&&!paused)vid.play().catch(()=>{});if(!film)wake()}},{threshold:.15});
  io.observe(view);
  ro=new ResizeObserver(()=>{stage.style.setProperty('--o',view.offsetTop+'px');stage.style.setProperty('--h',view.offsetHeight+'px')});ro.observe(stage);
  m=new Image();m.onload=()=>{if(!alive)return;shapes=[sample((x,n)=>{const h=n*.92*m.height/m.width;x.drawImage(m,n*.04,(n-h)/2,n*.92,h)}),...S.map(s=>icon(s[4]))];from=to=shapes[cur];t0=clock;wake()};m.src=MARK;

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    raf = 0;
    clearTimeout(wait);
    clearTimeout(filmStop);
    if (io) io.disconnect();
    if (ro) ro.disconnect();
    if (vid) {
      vid.pause();
      vid.removeAttribute('src');
      vid.load();
    }
    if (url) {
      Object.keys(url).forEach((key) => {
        Promise.resolve(url[key]).then((href) => {
          if (typeof href === 'string' && href.startsWith('blob:')) URL.revokeObjectURL(href);
        }).catch(() => {});
      });
    }
    if (m) m.onload = null;
    if (tabs) tabs.innerHTML = '';
    delete root.dataset.axReady;
  };
}

const ServicesShowcase = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return startServicesShowcase(root);
  }, []);

  return (
    <section className="ax" aria-label="Our services" ref={rootRef}>
      <div className="stage" data-s="0">
        <div className="side">
          <div className="tabs" role="tablist" aria-label="Choose a service" aria-orientation="vertical"></div>
          <div className="info" id="axinfo" role="tabpanel" aria-live="polite"><p>Pick a job you&apos;d love to stop doing by hand, and see what it looks like when we&apos;ve built it for you.</p></div>
        </div>
        <div className="view"><canvas aria-hidden="true"></canvas><video muted loop playsInline preload="auto"></video>
          <div className="ctl"><button type="button" className="pp" aria-label="Pause"></button></div>
        </div>
      </div>
      <p className="note">The films are examples. The names and figures in them are made up.</p>
    </section>
  );
};

export default ServicesShowcase;
