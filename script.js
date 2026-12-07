(()=>{const root=document.documentElement;let theme;try{theme=localStorage.getItem('ns-theme')}catch{}root.dataset.theme=theme|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const themeButton=document.querySelector('.theme');function updateTheme(){if(!themeButton)return;const dark=root.dataset.theme==='dark';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeButton.innerHTML=dark?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 15a8.5 8.5 0 0 1-11-11A9 9 0 1 0 20 15Z"/></svg>'}updateTheme();themeButton?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ns-theme',root.dataset.theme)}catch{}updateTheme();window.dispatchEvent(new Event('themechange'))});const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open)});links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('js');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');io.observe(el)}})}})();
// Procedural decagonal prism. Illustrative geometry, not research data.
(()=>{const canvas=document.querySelector('#crystal');if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;let yaw=.36,pitch=-.28,drag=false,lastX=0,lastY=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,w=0,h=0,visible=true,last=0;const N=10,verts=[],faces=[];const rings=[[-1.38,.68],[-1.08,1],[1.08,1],[1.38,.68]];rings.forEach(([z,r])=>{for(let i=0;i<N;i++){const a=2*Math.PI*i/N;verts.push([r*Math.cos(a),z,r*Math.sin(a)])}});for(let j=0;j<3;j++)for(let i=0;i<N;i++)faces.push([j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i]);faces.push([...Array(N).keys()].reverse(),[...Array(N).keys()].map(i=>3*N+i));const toggle=document.querySelector('#rotation');function button(){toggle.textContent=auto?'Pause rotation':'Resume rotation';toggle.setAttribute('aria-pressed',String(!auto))}button();toggle.addEventListener('click',()=>{auto=!auto;button();draw()});function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.max(1,w*d);canvas.height=Math.max(1,h*d);ctx.setTransform(d,0,0,d,0,0);draw()}function rotate([x,y,z]){const c=Math.cos(yaw),s=Math.sin(yaw),a=x*c+z*s,b=-x*s+z*c;return[a,y*Math.cos(pitch)-b*Math.sin(pitch),y*Math.sin(pitch)+b*Math.cos(pitch)]}function draw(){if(!w||!h)return;ctx.clearRect(0,0,w,h);const dark=document.documentElement.dataset.theme==='dark',scale=Math.min(w,h)*.26,cx=w/2,cy=h/2;ctx.strokeStyle=dark?'#ffffff14':'#00000010';ctx.lineWidth=1;for(let i=1;i<=3;i++){ctx.beginPath();ctx.ellipse(cx,cy,scale*(.55+i*.47),scale*(.55+i*.47),0,0,Math.PI*2);ctx.stroke()}ctx.setLineDash([4,7]);ctx.beginPath();ctx.moveTo(cx,0);ctx.lineTo(cx,h);ctx.moveTo(0,cy);ctx.lineTo(w,cy);ctx.stroke();ctx.setLineDash([]);const v=verts.map(rotate),p=v.map(([x,y,z])=>{const f=6/(6-z);return[cx+x*scale*f,cy-y*scale*f]});const ordered=faces.map(f=>({f,z:f.reduce((s,i)=>s+v[i][2],0)/f.length})).sort((a,b)=>a.z-b.z);for(const {f} of ordered){const a=v[f[0]],b=v[f[1]],c=v[f[2]],u=b.map((x,i)=>x-a[i]),t=c.map((x,i)=>x-a[i]),n=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]],l=Math.hypot(...n)||1;const lit=Math.abs((-.45*n[0]+.7*n[1]+.55*n[2])/l),gray=Math.round(70+lit*155);const g=ctx.createLinearGradient(p[f[0]][0],p[f[0]][1],p[f[2]][0],p[f[2]][1]);g.addColorStop(0,`rgb(${Math.min(245,gray+35)},${Math.min(245,gray+38)},${Math.min(250,gray+43)})`);g.addColorStop(.5,`rgb(${gray},${gray+2},${gray+5})`);g.addColorStop(1,`rgb(${Math.max(30,gray-44)},${Math.max(32,gray-42)},${Math.max(35,gray-37)})`);ctx.beginPath();f.forEach((i,j)=>j?ctx.lineTo(...p[i]):ctx.moveTo(...p[i]));ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=dark?'#ffffff40':'#22222245';ctx.stroke()}}function frame(t){if(auto&&!drag&&visible){yaw+=Math.min(t-last,50)*.00035;draw()}last=t;requestAnimationFrame(frame)}canvas.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-lastX)*.012;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-lastY)*.012));lastX=e.clientX;lastY=e.clientY;draw()});['pointerup','pointercancel','lostpointercapture'].forEach(event=>canvas.addEventListener(event,()=>drag=false));canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.15;pitch+=(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.15;draw()});new ResizeObserver(resize).observe(canvas);if('IntersectionObserver'in window)new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(canvas);window.addEventListener('themechange',draw);resize();requestAnimationFrame(frame)})();
// The furnace moves relative to the stationary ampoule.
(() => {
  const canvas = document.querySelector('#growth-demo');
  if (!canvas) return;
  const slider = document.querySelector('#growth-slider');
  const output = document.querySelector('#growth-value');
  const context = canvas.getContext('2d');

  function draw() {
    const {width, height} = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);

    const theme = getComputedStyle(document.documentElement);
    const ink = theme.getPropertyValue('--ink').trim();
    const center = width / 2;
    const sampleWidth = Math.min(52, width * 0.21);
    const sampleX = center - sampleWidth / 2;
    const sampleTop = height * 0.44;
    const sampleBottom = height * 0.82;
    const tipShoulder = sampleBottom - sampleWidth * 0.55;
    const travel = slider.valueAsNumber / 100;
    const front = sampleBottom - (sampleBottom - sampleTop) * travel;
    const hotHeight = height * 0.38;
    const coolHeight = height * 0.12;
    const furnaceWidth = Math.min(width * 0.94, 360);
    const furnaceX = center - furnaceWidth / 2;
    const gap = 4;

    context.fillStyle = '#a94b26';
    context.fillRect(furnaceX, front - hotHeight, furnaceWidth, hotHeight - gap);
    context.fillStyle = '#315f86';
    context.fillRect(furnaceX, front + gap, furnaceWidth, coolHeight - gap);

    context.font = '700 12px system-ui';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#fff';
    const zoneLabelX = (furnaceX + sampleX) / 2;
    context.fillText('Hot zone', zoneLabelX, front - hotHeight / 2, sampleX - furnaceX - 4);
    context.fillText('Cool zone', zoneLabelX, front + coolHeight / 2, sampleX - furnaceX - 4);

    context.beginPath();
    context.moveTo(sampleX, sampleTop);
    context.lineTo(sampleX + sampleWidth, sampleTop);
    context.lineTo(sampleX + sampleWidth, tipShoulder);
    context.lineTo(center, sampleBottom);
    context.lineTo(sampleX, tipShoulder);
    context.closePath();
    context.save();
    context.clip();
    context.fillStyle = '#ffba62';
    context.fillRect(sampleX, sampleTop, sampleWidth, front - sampleTop);
    context.fillStyle = '#aacfe9';
    context.fillRect(sampleX, front, sampleWidth, sampleBottom - front);
    context.strokeStyle = '#263446';
    context.setLineDash([4, 3]);
    const interfaceLine = new Path2D();
    interfaceLine.moveTo(sampleX, front);
    interfaceLine.lineTo(sampleX + sampleWidth, front);
    context.stroke(interfaceLine);
    context.restore();
    context.strokeStyle = ink;
    context.lineWidth = 2;
    context.stroke();

    context.fillStyle = '#172536';
    if (front - sampleTop > 22) {
      context.fillText('Liquid', center, (sampleTop + front) / 2, sampleWidth - 6);
    }
    if (tipShoulder - front > 22) {
      context.fillText('Solid', center, (front + tipShoulder) / 2, sampleWidth - 6);
    }
    context.fillStyle = ink;
    context.fillText('Stationary ampoule', center, height * 0.98);
    output.value = slider.value + '%';
  }

  slider.addEventListener('input', draw);
  new ResizeObserver(draw).observe(canvas);
  window.addEventListener('themechange', draw);
  draw();
})();

// Accessible Work navigation and optional local assets.
(()=>{const menu=document.querySelector('.work-nav'),button=menu?.querySelector('.work-toggle');function open(value){menu?.classList.toggle('is-open',value);button?.setAttribute('aria-expanded',String(value))}button?.addEventListener('click',()=>open(!menu.classList.contains('is-open')));if(matchMedia('(hover:hover)').matches){menu?.addEventListener('mouseenter',()=>open(true));menu?.addEventListener('mouseleave',()=>{if(!menu.contains(document.activeElement))open(false)});}document.addEventListener('click',e=>{if(!menu?.contains(e.target))open(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.classList.contains('is-open')){open(false);button.focus()}});menu?.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))open(false)});document.querySelectorAll('img[data-optional-src]').forEach(img=>{img.addEventListener('load',()=>{img.hidden=false;img.closest('.photo-tile')?.classList.add('has-photo')},{once:true});img.addEventListener('error',()=>{img.hidden=true},{once:true});img.src=img.dataset.optionalSrc});const download=document.querySelector('.cv-download'),note=document.querySelector('[data-cv-note]');if(download){download.hidden=true;fetch('assets/nicstrutz_cv.pdf',{method:'HEAD',cache:'no-store'}).then(r=>{if(!r.ok||!(r.headers.get('content-type')||'').includes('pdf'))return;download.hidden=false;if(note)note.hidden=true}).catch(()=>{if(note)note.textContent='To view the PDF locally, open the site through a local web server.'})}})();
